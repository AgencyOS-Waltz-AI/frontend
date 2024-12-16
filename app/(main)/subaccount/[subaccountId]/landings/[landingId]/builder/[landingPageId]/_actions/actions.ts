/* eslint-disable @typescript-eslint/no-explicit-any */
// 'use server'

// import api from '@/lib/axios'

// export async function saveLandingPage(landingPageId: string, content: string) {
//   try {
//     const { data } = await api.put(`/landing-page/${landingPageId}`, {
//       content,
//       updatedAt: new Date()
//     })
//     return { success: true, data }
//   } catch (error) {
//     console.error('Error saving landing page:', error)
//     return { success: false, error }
//   }
// }

'use server'

import prisma from '@/prisma/prisma-client'
import { Prisma } from '@prisma/client'
import { landingPageService } from '@/lib/ai-generation-axios'
import { v4 as uuid } from 'uuid'

// Define the type that matches GrapesJS's ProjectData structure
export type GrapesProjectData = {
  pages?: Array<{
    id: string
    type: string
    frames: Array<{
      component: {
        type: string
        components: unknown[]
        stylable?: string[]
      }
    }>
  }>
  assets?: unknown[]
  styles?: unknown[]
  [key: string]: unknown // Add index signature for other potential properties
}

interface SectionAttributes {
  'data-section-position'?: string
  'data-section-type'?: string
  'data-is-section'?: string
  'data-block-id'?: string
  [key: string]: unknown
}

interface Section {
  attributes?: SectionAttributes
  type?: string
  tagName?: string
  components?: unknown[]
  [key: string]: unknown
}

// Separate function to handle funnel creation
async function createFunnelForPage(
  pageId: string, // Generated UUID
  landingPageId: string,
  siteId: number,
  pageName: string
): Promise<number | null> {
  try {
    // Use the generated pageId in the API call
    const funnelResponse = await landingPageService.createFunnel({
      page_id: pageId, // Pass the UUID we generated
      landing_page_id: landingPageId,
      site_id: siteId,
      funnel_id: 0, // Initial value, will be replaced by API response
      funnel_name: pageName
    })

    // Parse the response string to number
    const funnelId = parseInt(funnelResponse, 10)
    return isNaN(funnelId) ? null : funnelId
  } catch (error) {
    console.error('Error creating funnel:', error)
    return null
  }
}

export async function saveLandingPage(
  landingPageId: string,
  content: GrapesProjectData,
  utmParams?: string | null,
  url?: string,
  editor?: any
) {
  try {
    // Start a transaction to ensure all updates are atomic
    console.log('Starting saveLandingPage with landingPageId:', landingPageId)

    const result = await prisma.$transaction(async tx => {
      // 1. Update Landing Page
      const updateData: Prisma.LandingPageUpdateInput = {
        content: content as unknown as Prisma.InputJsonValue,
        updatedAt: new Date()
      }

      if (utmParams !== undefined) {
        updateData.utmParams = utmParams
      }

      if (url) {
        updateData.url = url
      }

      const updatedPage = await tx.landingPage.update({
        where: { landingPageId },
        data: updateData
      })
      console.log('Updated landing page:', updatedPage)

      // 2. Get or Create Page with proper funnel handling
      let page = await tx.page.findFirst({
        where: {
          landingPageId,
          pageName: 'index.html'
        }
      })

      // if (!page) {
      //   page = await tx.page.create({
      //     data: {
      //       landingPageId,
      //       pageName: 'index.html',
      //       pageDescription: 'main',
      //       contentJson: content as unknown as Prisma.InputJsonValue,
      //       status: true,
      //       conversionGoal: 0
      //     }
      //   })
      // } else {
      //   page = await tx.page.update({
      //     where: { pageId: page.pageId },
      //     data: {
      //       contentJson: content as unknown as Prisma.InputJsonValue,
      //       updatedAt: new Date()
      //     }
      //   })
      // }

      // if (!page) {
      // Create funnel ID only for new pages
      console.log('Existing page found:', page)
      if (!page) {
        console.log('No existing page found, creating new page...')
        // Generate page ID first
        const pageId = uuid()
        console.log('Generated pageId:', pageId)

        // Create funnel before creating the page
        const funnelId = await createFunnelForPage(
          pageId, // Pass the generated UUID
          landingPageId,
          updatedPage.siteId,
          'index.html' // or a more descriptive name
        )
        console.log('Received funnelId from API:', funnelId)

        // Create the page with the generated IDs
        page = await tx.page.create({
          data: {
            pageId, // Use the same ID we used for funnel creation
            landingPageId,
            pageName: 'index.html',
            pageDescription: 'main',
            contentJson: content as unknown as Prisma.InputJsonValue,
            status: true,
            conversionGoal: 0,
            funnelId // Will be null if funnel creation failed
          }
        })
        console.log('Created new page:', page)
      } else if (!page.funnelId) {
        // If page exists but doesn't have a funnelId, create one
        console.log('Existing page has no funnelId, creating funnel...')
        const funnelId = await createFunnelForPage(
          page.pageId,
          landingPageId,
          updatedPage.siteId,
          'index.html'
        )
        console.log('Received funnelId for existing page:', funnelId)

        // Update the page with the new funnelId
        page = await tx.page.update({
          where: { pageId: page.pageId },
          data: {
            funnelId,
            contentJson: content as unknown as Prisma.InputJsonValue,
            updatedAt: new Date()
          }
        })
        console.log('Updated existing page with funnelId:', page)
      } else {
        // Update existing page that already has a funnelId
        page = await tx.page.update({
          where: { pageId: page.pageId },
          data: {
            contentJson: content as unknown as Prisma.InputJsonValue,
            updatedAt: new Date()
          }
        })
        console.log('Updated existing page:', page)
      }

      // 3. Handle Sections - First delete existing sections
      await tx.section.deleteMany({
        where: { pageId: page.pageId }
      })

      // Get top-level sections from content with proper typing
      const wrapper = content.pages?.[0]?.frames?.[0]?.component
      const sections = (wrapper?.components?.filter(
        comp => (comp as Section).attributes?.['data-is-section'] === 'true'
      ) || []) as Section[]

      // Create new sections with proper typing
      const sectionPromises = sections.map(async (section: Section) => {
        const position = parseInt(
          section.attributes?.['data-section-position'] || '0',
          10
        )
        const blockId = section.attributes?.['data-block-id']

        // Get block information from GrapesJS block manager
        let sectionName = 'Unknown Section'
        let sectionDescription = ''

        if (editor && blockId) {
          const block = editor.Blocks.get(blockId)
          if (block) {
            sectionName =
              block.get('label') || section.tagName || 'Unknown Section'
            sectionDescription =
              block.get('description') ||
              `${sectionName} at position ${position}`
          }
        } else {
          // Fallback to tagName if block info not available
          sectionName = section.tagName || 'Unknown Section'
          sectionDescription = `${sectionName} at position ${position}`
        }

        return tx.section.create({
          data: {
            pageId: page.pageId,
            sectionName,
            sectionDescription,
            contentJson: section as unknown as Prisma.InputJsonValue,
            status: true,
            order: position
          }
        })
      })

      await Promise.all(sectionPromises)

      return { updatedPage, page }
    })

    return { success: true, data: result.updatedPage }
  } catch (error) {
    console.error('Error in saveLandingPage:', error)
    return { success: false, error }
  }
}

export async function markLandingPageAsEnhanced(landingPageId: string) {
  try {
    const updatedPage = await prisma.landingPage.update({
      where: {
        landingPageId
      },
      data: {
        aiEnhanced: true
      }
    })
    return { success: true, data: updatedPage }
  } catch (error) {
    console.error('Error updating landing page AI status:', error)
    return { success: false, error }
  }
}
// export async function updateLandingPageUtmParams(
//   landingPageId: string,
//   utmParams: string | null
// ) {
//   try {
//     const updatedPage = await prisma.landingPage.update({
//       where: {
//         landingPageId
//       },
//       data: {
//         utmParams,
//         updatedAt: new Date()
//       }
//     })
//     return { success: true, data: updatedPage }
//   } catch (error) {
//     console.error('Error updating UTM params:', error)
//     return { success: false, error }
//   }
// }

// export async function updateLandingPageUtmParams(
//   landingPageId: string,
//   utmParams: string | null
// ) {
//   try {
//     const updatedPage = await prisma.landingPage.update({
//       where: {
//         landingPageId
//       },
//       data: {
//         utmParams,
//         updatedAt: new Date()
//       }
//     })
//     return { success: true, data: updatedPage }
//   } catch (error) {
//     console.error('Error updating UTM params:', error)
//     return { success: false, error }
//   }
// }

/////////////////////////////////////////////attaemt to get block types/////
// const blockTypes: Record<string, string> = {
//   // grapesjs Blocks from Basic category
//   column1: 'Single Column',
//   column2: 'Two Columns',
//   column3: 'Three Columns',
//   'column3-7': 'Asymmetric Columns',
//   text: 'Text Component',
//   link: 'Link Component',
//   image: 'Image Component',
//   video: 'Video Component',
//   map: 'Map Component',
//   header: 'Header Section',
//   footer: 'Footer Section',
//   // components-forms blocks
//   form: 'Form container',
//   input: 'Input field',
//   textarea: 'Textarea',
//   select: 'Select input',
//   label: 'Label',
//   checkbox: 'Checkbox',
//   radio: 'Radio button',
//   // preset-newsletter Blocks
//   sect100: 'Full-width single-cell section',
//   sect50: 'Two-cell section (50% each)',
//   sect30: 'Three-cell section (33.33% each)',
//   sect37: 'Two-cell section (30% and 70%)',
//   button: 'Button block',
//   divider: 'Divider block',
//   'text-sect': 'Heading and paragraph block',
//   'link-block': 'Link block',
//   quote: 'Quote component',
//   'grid-items': 'Two-component grid',
//   'list-items': 'Two-item list',
//   // grapesjs-tailwind Blocks
//   a1: 'Call-to-action block 1',
//   a2: 'Call-to-action block 2',
//   a3: 'Call-to-action block 3',
//   a4: 'Call-to-action block 4',
//   b1: 'Blog post block 1',
//   b2: 'Blog post block 2',
//   b3: 'Blog post block 3',
//   b4: 'Blog post block 4',
//   b5: 'Blog post block 5',
//   c1: 'Contact block 1',
//   c2: 'Contact block 2',
//   c3: 'Contact block 3',
//   d1: 'Content block 1',
//   d2: 'Content block 2',
//   d3: 'Content block 3',
//   d4: 'Content block 4',
//   d5: 'Content block 5',
//   d6: 'Content block 6',
//   d7: 'Content block 7',
//   d8: 'Content block 8',
//   e1: 'E-commerce block 1',
//   e2: 'E-commerce block 2',
//   e3: 'E-commerce block 3',
//   f1: 'Feature block 1',
//   f2: 'Feature block 2',
//   f3: 'Feature block 3',
//   f4: 'Feature block 4',
//   f5: 'Feature block 5',
//   f6: 'Feature block 6',
//   f7: 'Feature block 7',
//   f8: 'Feature block 8',
//   g1: 'Gallery block 1',
//   g2: 'Gallery block 2',
//   g3: 'Gallery block 3',
//   h1: 'Header block 1',
//   h2: 'Header block 2',
//   h3: 'Header block 3',
//   h4: 'Header block 4',
//   m1: 'Testimonial block 1',
//   m2: 'Testimonial block 2',
//   m3: 'Testimonial block 3',
//   p1: 'Pricing block 1',
//   p2: 'Pricing block 2',
//   q1: 'Step block 1',
//   q3: 'Step block 3',
//   r1: 'Hero block 1',
//   r2: 'Hero block 2',
//   r3: 'Hero block 3',
//   r4: 'Hero block 4',
//   r5: 'Hero block 5',
//   r6: 'Hero block 6',
//   s1: 'Statistic block 1',
//   s2: 'Statistic block 2',
//   s3: 'Statistic block 3',
//   t1: 'Team block 1',
//   t2: 'Team block 2',
//   t3: 'Team block 3',
//   z1: 'Footer block 1',
//   z2: 'Footer block 2',
//   z3: 'Footer block 3',
//   z4: 'Footer block 4',
//   z5: 'Footer block 5'
// }

// function findMainBlockType(component: any): string {
//   // Check if this is a main block component
//   if (component.tagName === 'section') {
//     // For tailwind blocks (like hero, cta, etc.)
//     return 'r1' // assuming this is a hero block, adjust based on actual data
//   }

//   if (component.type === 'table') {
//     return 'grid-items' // This is a two-component grid
//   }

//   if (component.type === 'link' && !component.parent) {
//     return 'link' // This is a standalone link component
//   }

//   // For basic components that might be the main block
//   const basicTypes = ['text', 'link', 'image', 'video', 'map']
//   if (basicTypes.includes(component.type) && !component.parent) {
//     return component.type
//   }

//   // If no main block type found yet, check the first component
//   if (component.components?.length > 0) {
//     return findMainBlockType(component.components[0])
//   }

//   return 'unknown'
// }

//////////////////////////////////////////////////////////////////////////////
// May be needed for proper section name and description management
export interface BlockMetadata {
  name: string
  description: string
  category: string
}

export const blockTypes: Record<string, BlockMetadata> = {
  // grapesjs Blocks from Basic category
  column1: {
    name: 'Single Column',
    description: 'A single full-width column layout',
    category: 'Basic'
  },
  column2: {
    name: 'Two Columns',
    description: 'A layout with two equally spaced columns',
    category: 'Basic'
  },
  column3: {
    name: 'Three Columns',
    description: 'A layout with three equally spaced columns',
    category: 'Basic'
  },
  'column3-7': {
    name: 'Asymmetric Columns',
    description: 'Columns with an asymmetric layout (30% and 70%)',
    category: 'Basic'
  },
  text: {
    name: 'Text Component',
    description: 'A simple text element for content',
    category: 'Basic'
  },
  link: {
    name: 'Link Component',
    description: 'Hyperlink for navigation or references',
    category: 'Basic'
  },
  image: {
    name: 'Image Component',
    description: 'Add visual elements with an image component',
    category: 'Basic'
  },
  video: {
    name: 'Video Component',
    description: 'Embed video content in your layout',
    category: 'Basic'
  },
  map: {
    name: 'Map Component',
    description: 'Embed an interactive map for locations',
    category: 'Basic'
  },
  header: {
    name: 'Header Section',
    description: 'Header layout for branding and navigation',
    category: 'Basic'
  },
  footer: {
    name: 'Footer Section',
    description: 'Footer layout for site information and links',
    category: 'Basic'
  },
  // components-forms blocks
  form: {
    name: 'Form Container',
    description: 'A container for form elements',
    category: 'Forms'
  },
  input: {
    name: 'Input Field',
    description: 'A single-line input field for text',
    category: 'Forms'
  },
  textarea: {
    name: 'Textarea',
    description: 'A multi-line text input field',
    category: 'Forms'
  },
  select: {
    name: 'Select Input',
    description: 'A dropdown selector for options',
    category: 'Forms'
  },
  label: {
    name: 'Label',
    description: 'Label for form elements',
    category: 'Forms'
  },
  checkbox: {
    name: 'Checkbox',
    description: 'A checkbox for boolean input',
    category: 'Forms'
  },
  radio: {
    name: 'Radio Button',
    description: 'A radio button for single-choice selection',
    category: 'Forms'
  },
  // preset-newsletter Blocks
  sect100: {
    name: 'Full-width single-cell section',
    description: 'A full-width section with a single cell',
    category: 'Basic'
  },
  sect50: {
    name: 'Two-cell section (50% each)',
    description: 'A section split into two equal cells',
    category: 'Basic'
  },
  sect30: {
    name: 'Three-cell section (33.33% each)',
    description: 'A section split into three equal cells',
    category: 'Basic'
  },
  sect37: {
    name: 'Two-cell section (30% and 70%)',
    description: 'A section with asymmetric cell sizes',
    category: 'Basic'
  },
  button: {
    name: 'Button block',
    description: 'Clickable button for calls-to-action',
    category: 'Basic'
  },
  divider: {
    name: 'Divider block',
    description: 'A horizontal line to separate content',
    category: 'Basic'
  },
  'text-sect': {
    name: 'Heading and paragraph block',
    description: 'A heading and paragraph block',
    category: 'Basic'
  },
  'link-block': {
    name: 'Link block',
    description: 'A block containing navigable links',
    category: 'Basic'
  },
  quote: {
    name: 'Quote component',
    description: 'A block to highlight quotes or testimonials',
    category: 'Basic'
  },
  'grid-items': {
    name: 'Two-component grid',
    description: 'A grid layout with two components',
    category: 'Basic'
  },
  'list-items': {
    name: 'Two-item List',
    description: 'A simple two-item list layout',
    category: 'Basic'
  },
  // grapesjs-tailwind Blocks
  a1: {
    name: 'Call-to-action Block 1',
    description: 'An engaging block for primary calls-to-action',
    category: 'CTA'
  },
  a2: {
    name: 'Call-to-action Block 2',
    description: 'An engaging block for primary calls-to-action',
    category: 'CTA'
  },
  a3: {
    name: 'Call-to-action Block 3',
    description: 'An engaging block for primary calls-to-action',
    category: 'CTA'
  },
  a4: {
    name: 'Call-to-action Block 4',
    description: 'An engaging block for primary calls-to-action',
    category: 'CTA'
  },
  b1: {
    name: 'Blog post block 1',
    description: 'A layout optimized for blog posts',
    category: 'Blog'
  },
  b2: {
    name: 'Blog post block 2',
    description: 'A layout optimized for blog posts',
    category: 'Blog'
  },
  b3: {
    name: 'Blog post block 3',
    description: 'A layout optimized for blog posts',
    category: 'Blog'
  },
  b4: {
    name: 'Blog post block 4',
    description: 'A layout optimized for blog posts',
    category: 'Blog'
  },
  b5: {
    name: 'Blog post block 5',
    description: 'A layout optimized for blog posts',
    category: 'Blog'
  },
  c1: {
    name: 'Contact block 1',
    description: 'A contact section with form and details',
    category: 'Contact'
  },
  c2: {
    name: 'Contact block 2',
    description: 'A contact section with form and details',
    category: 'Contact'
  },
  c3: {
    name: 'Contact block 3',
    description: 'A contact section with form and details',
    category: 'Contact'
  },
  d1: {
    name: 'Content block 1',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  d2: {
    name: 'Content block 2',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  d3: {
    name: 'Content block 3',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  d4: {
    name: 'Content block 4',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  d5: {
    name: 'Content block 5',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  d6: {
    name: 'Content block 6',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  d7: {
    name: 'Content block 7',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  d8: {
    name: 'Content block 8',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  // E-commerce Blocks
  e1: {
    name: 'E-commerce block 1',
    description: 'Showcase a single product with description and pricing',
    category: 'Commerce'
  },
  e2: {
    name: 'E-commerce block 2',
    description: 'Showcase a single product with description and pricing',
    category: 'Commerce'
  },
  e3: {
    name: 'E-commerce block 3',
    description: 'Showcase a single product with description and pricing',
    category: 'Commerce'
  },
  f1: {
    name: 'Feature block 1',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  f2: {
    name: 'Feature block 2',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  f3: {
    name: 'Feature block 3',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  f4: {
    name: 'Feature block 4',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  f5: {
    name: 'Feature block 5',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  f6: {
    name: 'Feature block 6',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  f7: {
    name: 'Feature block 7',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  f8: {
    name: 'Feature block 8',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  g1: {
    name: 'Gallery block 1',
    description: 'A block to showcase images in a gallery format',
    category: 'Gallery'
  },
  g2: {
    name: 'Gallery block 2',
    description: 'A block to showcase images in a gallery format',
    category: 'Gallery'
  },
  g3: {
    name: 'Gallery block 3',
    description: 'A block to showcase images in a gallery format',
    category: 'Gallery'
  },
  h1: {
    name: 'Header block 1',
    description: 'A block to showcase images in a gallery format',
    category: 'Header'
  },
  h2: {
    name: 'Header block 2',
    description: 'A block to showcase images in a gallery format',
    category: 'Header'
  },
  h3: {
    name: 'Header block 3',
    description: 'A block to showcase images in a gallery format',
    category: 'Header'
  },
  h4: {
    name: 'Header block 4',
    description: 'A block to showcase images in a gallery format',
    category: 'Header'
  },
  m1: {
    name: 'Testimonial block 1',
    description: 'A block to showcase testimonials',
    category: 'Testimonials'
  },
  m2: {
    name: 'Testimonial block 2',
    description: 'A block to showcase testimonials',
    category: 'Testimonials'
  },
  m3: {
    name: 'Testimonial block 3',
    description: 'A block to showcase testimonials',
    category: 'Testimonials'
  },
  p1: {
    name: 'Pricing block 1',
    description: 'A block to showcase pricing options',
    category: 'Pricing'
  },
  p2: {
    name: 'Pricing block 2',
    description: 'A block to showcase pricing options',
    category: 'Pricing'
  },
  q1: {
    name: 'Step block 1',
    description: 'A block to showcase steps or process',
    category: 'Steps'
  },
  q3: {
    name: 'Step block 3',
    description: 'A block to showcase steps or process',
    category: 'Steps'
  },
  r1: {
    name: 'Hero block 1',
    description: 'A block to showcase hero content',
    category: 'Hero'
  },
  r2: {
    name: 'Hero block 2',
    description: 'A block to showcase hero content',
    category: 'Hero'
  },
  r3: {
    name: 'Hero block 3',
    description: 'A block to showcase hero content',
    category: 'Hero'
  },
  r4: {
    name: 'Hero block 4',
    description: 'A block to showcase hero content',
    category: 'Hero'
  },
  r5: {
    name: 'Hero block 5',
    description: 'A block to showcase hero content',
    category: 'Hero'
  },
  r6: {
    name: 'Hero block 6',
    description: 'A block to showcase hero content',
    category: 'Hero'
  },
  s1: {
    name: 'Statistic block 1',
    description: 'A block to showcase statistics',
    category: 'Statistics'
  },
  s2: {
    name: 'Statistic block 2',
    description: 'A block to showcase statistics',
    category: 'Statistics'
  },
  s3: {
    name: 'Statistic block 3',
    description: 'A block to showcase statistics',
    category: 'Statistics'
  },
  t1: {
    name: 'Team block 1',
    description: 'A block to showcase team members',
    category: 'Team'
  },
  t2: {
    name: 'Team block 2',
    description: 'A block to showcase team members',
    category: 'Team'
  },
  t3: {
    name: 'Team block 3',
    description: 'A block to showcase team members',
    category: 'Team'
  },
  z1: {
    name: 'Footer block 1',
    description: 'A block to showcase footer content',
    category: 'Footer'
  },
  z2: {
    name: 'Footer block 2',
    description: 'A block to showcase footer content',
    category: 'Footer'
  },
  z3: {
    name: 'Footer block 3',
    description: 'A block to showcase footer content',
    category: 'Footer'
  },
  z4: {
    name: 'Footer block 4',
    description: 'A block to showcase footer content',
    category: 'Footer'
  },
  z5: {
    name: 'Footer block 5',
    description: 'A block to showcase footer content',
    category: 'Footer'
  }
}

// export function getBlockMetadata(blockId: string): BlockMetadata {
//   return (
//     blockTypes[blockId] || {
//       name: 'Custom Section',
//       description: 'User-defined content section',
//       category: 'Custom'
//     }
//   )
// }
