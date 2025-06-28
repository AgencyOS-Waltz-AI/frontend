/* eslint-disable @typescript-eslint/no-explicit-any */

import { Prisma } from '@prisma/client'

// May be needed for proper section name and description management
export interface BlockMetadata {
  name: string
  description: string
  category: string
  tagName: string
}

export type landingPageWithPages = Prisma.LandingPageGetPayload<{
  include: {
    Page: true
    Landing: true
  }
}>

export const blockTypes: Record<string, BlockMetadata & { ids?: string[] }> = {
  // grapesjs Blocks from Basic category - standalone elements
  column1: {
    name: 'Single Column',
    description: 'A single full-width column layout',
    category: 'Basic',
    tagName: '100% Width Column',
    ids: ['ik5g']
  },
  column2: {
    name: 'Two Columns',
    description: 'A layout with two equally spaced columns',
    category: 'Basic',
    tagName: 'Two Equal Columns',
    ids: ['i484']
  },
  column3: {
    name: 'Three Columns',
    description: 'A layout with three equally spaced columns',
    category: 'Basic',
    tagName: 'Three Equal Columns',
    ids: ['i3ez']
  },
  'column3-7': {
    name: 'Asymmetric Columns',
    description: 'Columns with an asymmetric layout (30% and 70%)',
    category: 'Basic',
    tagName: 'Asymmetric Columns (30/70)',
    ids: ['ibsh']
  },
  text: {
    name: 'Text Block',
    description: 'standalone text element',
    category: 'Basic',
    tagName: 'Text Block'
  },
  link: {
    name: 'Link Block',
    description: 'Standalone link element',
    category: 'Basic',
    tagName: 'Link Block'
  },
  image: {
    name: 'Image Block',
    description: 'Standalone image element',
    category: 'Basic',
    tagName: 'Image Block'
  },
  video: {
    name: 'Video Component',
    description: 'Embed video content in your layout',
    category: 'Basic',
    tagName: 'Video Block'
  },
  map: {
    name: 'Map Component',
    description: 'Embed an interactive map for locations',
    category: 'Basic',
    tagName: 'Map Block'
  },
  header: {
    name: 'Header Section',
    description: 'Header layout for branding and navigation',
    category: 'Basic',
    tagName: 'Header Section'
  },
  footer: {
    name: 'Footer Section',
    description: 'Footer layout for site information and links',
    category: 'Basic',
    tagName: 'Footer Section'
  },
  // components-forms blocks
  form: {
    name: 'Form Container',
    description: 'A container for form elements',
    category: 'Forms',
    tagName: 'Form Section'
  },
  input: {
    name: 'Input Field',
    description: 'A single-line input field for text',
    category: 'Forms',
    tagName: 'Input Field'
  },
  textarea: {
    name: 'Textarea',
    description: 'A multi-line text input field',
    category: 'Forms',
    tagName: 'Text Area'
  },
  select: {
    name: 'Select Input',
    description: 'A dropdown selector for options',
    category: 'Forms',
    tagName: 'Dropdown Select'
  },
  label: {
    name: 'Label',
    description: 'Label for form elements',
    category: 'Forms',
    tagName: 'Form Label'
  },
  checkbox: {
    name: 'Checkbox',
    description: 'A checkbox for boolean input',
    category: 'Forms',
    tagName: 'Checkbox'
  },
  radio: {
    name: 'Radio Button',
    description: 'A radio button for single-choice selection',
    category: 'Forms',
    tagName: 'Radio Button'
  },
  // preset-newsletter Blocks
  sect100: {
    name: 'Full-width single-cell section',
    description: 'A full-width section with a single cell',
    category: 'Basic',
    tagName: 'Full-width Section'
  },
  sect50: {
    name: 'Two-cell section (50% each)',
    description: 'A section split into two equal cells',
    category: 'Basic',
    tagName: 'Two-column Section'
  },
  sect30: {
    name: 'Three-cell section (33.33% each)',
    description: 'A section split into three equal cells',
    category: 'Basic',
    tagName: 'Three-column Section'
  },
  sect37: {
    name: 'Two-cell section (30% and 70%)',
    description: 'A section with asymmetric cell sizes',
    category: 'Basic',
    tagName: 'Asymmetric Section (30/70)'
  },
  button: {
    name: 'Button block',
    description: 'A standalone button element',
    category: 'Basic',
    tagName: 'Button Block'
  },
  divider: {
    name: 'Divider block',
    description: 'A horizontal line to separate content',
    category: 'Basic',
    tagName: 'Divider Block'
  },
  'text-sect': {
    name: 'Heading and paragraph block',
    description: 'A heading and paragraph block',
    category: 'Basic',
    tagName: 'Text Section'
  },
  'link-block': {
    name: 'Link block',
    description: 'A block containing navigable links',
    category: 'Basic',
    tagName: 'Link Section'
  },
  quote: {
    name: 'Quote component',
    description: 'A block to highlight quotes or testimonials',
    category: 'Basic',
    tagName: 'Quote Block'
  },
  'grid-items': {
    name: 'Two-component grid',
    description: 'A grid layout with two components',
    category: 'Basic',
    tagName: 'Two-item Grid'
  },
  'list-items': {
    name: 'Two-item List',
    description: 'A simple two-item list layout',
    category: 'Basic',
    tagName: 'Two-item List'
  },
  // grapesjs-tailwind Blocks
  'cta-block-1': {
    name: 'Call-to-action Block 1',
    description: 'An engaging block for primary calls-to-action',
    category: 'CTA',
    tagName: 'CTA Block Style 1'
  },
  'cta-block-2': {
    name: 'Call-to-action Block 2',
    description: 'An engaging block for primary calls-to-action',
    category: 'CTA',
    tagName: 'CTA Block Style 2'
  },
  'cta-block-3': {
    name: 'Call-to-action Block 3',
    description: 'An engaging block for primary calls-to-action',
    category: 'CTA',
    tagName: 'CTA Block Style 3'
  },
  'cta-block-4': {
    name: 'Call-to-action Block 4',
    description: 'An engaging block for primary calls-to-action',
    category: 'CTA',
    tagName: 'CTA Block Style 4'
  },
  'blog-block-1': {
    name: 'Blog post block 1',
    description: 'A layout optimized for blog posts',
    category: 'Blog',
    tagName: 'Blog Block Style 1'
  },
  'blog-block-2': {
    name: 'Blog post block 2',
    description: 'A layout optimized for blog posts',
    category: 'Blog',
    tagName: 'Blog Block Style 2'
  },
  'blog-block-3': {
    name: 'Blog post block 3',
    description: 'A layout optimized for blog posts',
    category: 'Blog',
    tagName: 'Blog Block Style 3'
  },
  'blog-block-4': {
    name: 'Blog post block 4',
    description: 'A layout optimized for blog posts',
    category: 'Blog',
    tagName: 'Blog Block Style 4'
  },
  'blog-block-5': {
    name: 'Blog post block 5',
    description: 'A layout optimized for blog posts',
    category: 'Blog',
    tagName: 'Blog Block Style 5'
  },
  'contact-block-1': {
    name: 'Contact block 1',
    description: 'A contact section with form and details',
    category: 'Contact',
    tagName: 'Contact Block Style 1'
  },
  'contact-block-2': {
    name: 'Contact block 2',
    description: 'A contact section with form and details',
    category: 'Contact',
    tagName: 'Contact Block Style 2'
  },
  'contact-block-3': {
    name: 'Contact block 3',
    description: 'A contact section with form and details',
    category: 'Contact',
    tagName: 'Contact Block Style 3'
  },
  'content-block-1': {
    name: 'Content block 1',
    description: 'Standard content block with text and visuals',
    category: 'Content',
    tagName: 'Content Block Style 1'
  },
  'content-block-2': {
    name: 'Content block 2',
    description: 'Standard content block with text and visuals',
    category: 'Content',
    tagName: 'Content Block Style 2'
  },
  'content-block-3': {
    name: 'Content block 3',
    description: 'Standard content block with text and visuals',
    category: 'Content',
    tagName: 'Content Block Style 3'
  },
  'content-block-4': {
    name: 'Content block 4',
    description: 'Standard content block with text and visuals',
    category: 'Content',
    tagName: 'Content Block Style 4'
  },
  'content-block-5': {
    name: 'Content block 5',
    description: 'Standard content block with text and visuals',
    category: 'Content',
    tagName: 'Content Block Style 5'
  },
  'content-block-6': {
    name: 'Content block 6',
    description: 'Standard content block with text and visuals',
    category: 'Content',
    tagName: 'Content Block Style 6'
  },
  'content-block-7': {
    name: 'Content block 7',
    description: 'Standard content block with text and visuals',
    category: 'Content',
    tagName: 'Content Block Style 7'
  },
  'content-block-8': {
    name: 'Content block 8',
    description: 'Standard content block with text and visuals',
    category: 'Content',
    tagName: 'Content Block Style 8'
  },
  // E-commerce Blocks
  'commerce-block-1': {
    name: 'E-commerce block 1',
    description: 'Showcase a single product with description and pricing',
    category: 'Commerce',
    tagName: 'Product Block Style 1'
  },
  'commerce-block-2': {
    name: 'E-commerce block 2',
    description: 'Showcase a single product with description and pricing',
    category: 'Commerce',
    tagName: 'Product Block Style 2'
  },
  'commerce-block-3': {
    name: 'E-commerce block 3',
    description: 'Showcase a single product with description and pricing',
    category: 'Commerce',
    tagName: 'Product Block Style 3'
  },
  'feature-block-1': {
    name: 'Feature block 1',
    description: 'A block to highlight features or benefits',
    category: 'Features',
    tagName: 'Feature Block Style 1'
  },
  'feature-block-2': {
    name: 'Feature block 2',
    description: 'A block to highlight features or benefits',
    category: 'Features',
    tagName: 'Feature Block Style 2'
  },
  'feature-block-3': {
    name: 'Feature block 3',
    description: 'A block to highlight features or benefits',
    category: 'Features',
    tagName: 'Feature Block Style 3'
  },
  'feature-block-4': {
    name: 'Feature block 4',
    description: 'A block to highlight features or benefits',
    category: 'Features',
    tagName: 'Feature Block Style 4'
  },
  'feature-block-5': {
    name: 'Feature block 5',
    description: 'A block to highlight features or benefits',
    category: 'Features',
    tagName: 'Feature Block Style 5'
  },
  'feature-block-6': {
    name: 'Feature block 6',
    description: 'A block to highlight features or benefits',
    category: 'Features',
    tagName: 'Feature Block Style 6'
  },
  'feature-block-7': {
    name: 'Feature block 7',
    description: 'A block to highlight features or benefits',
    category: 'Features',
    tagName: 'Feature Block Style 7'
  },
  'feature-block-8': {
    name: 'Feature block 8',
    description: 'A block to highlight features or benefits',
    category: 'Features',
    tagName: 'Feature Block Style 8'
  },
  'gallery-block-1': {
    name: 'Gallery block 1',
    description: 'A block to showcase images in a gallery format',
    category: 'Gallery',
    tagName: 'Gallery Block Style 1'
  },
  'gallery-block-2': {
    name: 'Gallery block 2',
    description: 'A block to showcase images in a gallery format',
    category: 'Gallery',
    tagName: 'Gallery Block Style 2'
  },
  'gallery-block-3': {
    name: 'Gallery block 3',
    description: 'A block to showcase images in a gallery format',
    category: 'Gallery',
    tagName: 'Gallery Block Style 3'
  },
  'header-block-1': {
    name: 'Header block 1',
    description: 'A block to showcase images in a gallery format',
    category: 'Header',
    tagName: 'Header Block Style 1'
  },
  'header-block-2': {
    name: 'Header block 2',
    description: 'A block to showcase images in a gallery format',
    category: 'Header',
    tagName: 'Header Block Style 2'
  },
  'header-block-3': {
    name: 'Header block 3',
    description: 'A block to showcase images in a gallery format',
    category: 'Header',
    tagName: 'Header Block Style 3'
  },
  'header-block-4': {
    name: 'Header block 4',
    description: 'A block to showcase images in a gallery format',
    category: 'Header',
    tagName: 'Header Block Style 4'
  },
  'testimonial-block-1': {
    name: 'Testimonial block 1',
    description: 'A block to showcase testimonials',
    category: 'Testimonials',
    tagName: 'Testimonial Block Style 1'
  },
  'testimonial-block-2': {
    name: 'Testimonial block 2',
    description: 'A block to showcase testimonials',
    category: 'Testimonials',
    tagName: 'Testimonial Block Style 2'
  },
  'testimonial-block-3': {
    name: 'Testimonial block 3',
    description: 'A block to showcase testimonials',
    category: 'Testimonials',
    tagName: 'Testimonial Block Style 3'
  },
  'pricing-block-1': {
    name: 'Pricing block 1',
    description: 'A block to showcase pricing options',
    category: 'Pricing',
    tagName: 'Pricing Block Style 1'
  },
  'pricing-block-2': {
    name: 'Pricing block 2',
    description: 'A block to showcase pricing options',
    category: 'Pricing',
    tagName: 'Pricing Block Style 2'
  },
  'step-block-1': {
    name: 'Step block 1',
    description: 'A block to showcase steps or process',
    category: 'Steps',
    tagName: 'Step Block Style 1'
  },
  'step-block-3': {
    name: 'Step block 3',
    description: 'A block to showcase steps or process',
    category: 'Steps',
    tagName: 'Step Block Style 3'
  },
  'hero-block-1': {
    name: 'Hero block 1',
    description: 'A block to showcase hero content',
    category: 'Hero',
    tagName: 'Hero Block Style 1'
  },
  'hero-block-2': {
    name: 'Hero block 2',
    description: 'A block to showcase hero content',
    category: 'Hero',
    tagName: 'Hero Block Style 2'
  },
  'hero-block-3': {
    name: 'Hero block 3',
    description: 'A block to showcase hero content',
    category: 'Hero',
    tagName: 'Hero Block Style 3'
  },
  'hero-block-4': {
    name: 'Hero block 4',
    description: 'A block to showcase hero content',
    category: 'Hero',
    tagName: 'Hero Block Style 4'
  },
  'hero-block-5': {
    name: 'Hero block 5',
    description: 'A block to showcase hero content',
    category: 'Hero',
    tagName: 'Hero Block Style 5'
  },
  'hero-block-6': {
    name: 'Hero block 6',
    description: 'A block to showcase hero content',
    category: 'Hero',
    tagName: 'Hero Block Style 6'
  },
  'statistic-block-1': {
    name: 'Statistic block 1',
    description: 'A block to showcase statistics',
    category: 'Statistics',
    tagName: 'Statistic Block Style 1'
  },
  'statistic-block-2': {
    name: 'Statistic block 2',
    description: 'A block to showcase statistics',
    category: 'Statistics',
    tagName: 'Statistic Block Style 2'
  },
  'statistic-block-3': {
    name: 'Statistic block 3',
    description: 'A block to showcase statistics',
    category: 'Statistics',
    tagName: 'Statistic Block Style 3'
  },
  'team-block-1': {
    name: 'Team block 1',
    description: 'A block to showcase team members',
    category: 'Team',
    tagName: 'Team Block Style 1'
  },
  'team-block-2': {
    name: 'Team block 2',
    description: 'A block to showcase team members',
    category: 'Team',
    tagName: 'Team Block Style 2'
  },
  'team-block-3': {
    name: 'Team block 3',
    description: 'A block to showcase team members',
    category: 'Team',
    tagName: 'Team Block Style 3'
  },
  'footer-1': {
    name: 'Footer block 1',
    description: 'A block to showcase footer content',
    category: 'Footer',
    tagName: 'Footer Block Style 1'
  },
  'footer-2': {
    name: 'Footer block 2',
    description: 'A block to showcase footer content',
    category: 'Footer',
    tagName: 'Footer Block Style 2'
  },
  'footer-3': {
    name: 'Footer block 3',
    description: 'A block to showcase footer content',
    category: 'Footer',
    tagName: 'Footer Block Style 3'
  },
  'footer-4': {
    name: 'Footer block 4',
    description: 'A block to showcase footer content',
    category: 'Footer',
    tagName: 'Footer Block Style 4'
  },
  'footer-5': {
    name: 'Footer block 5',
    description: 'A block to showcase footer content',
    category: 'Footer',
    tagName: 'Footer Block Style 5'
  }
}

// Helper to determine if a component is a standalone basic element
export function isStandaloneBasicElement(component: any): boolean {
  const basicTypes = ['text', 'button', 'image', 'link']
  return (
    basicTypes.includes(component.type) &&
    (!component.parent || component.parent.type === 'wrapper')
  )
}

// Helper to get block type for component
export function getBlockType(component: any): string {
  // Check if it's a standalone basic element
  if (isStandaloneBasicElement(component)) {
    return component.type
  }

  // Check for block ID attribute
  if (component.attributes?.['data-block-id']) {
    return component.attributes['data-block-id']
  }

  // Recursively check parent components
  if (component.parent) {
    return getBlockType(component.parent)
  }

  return 'unknown'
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

// Helper function to format section name and description from block ID
export function getSectionMetadata(
  blockId: string,
  position: number
): { name: string; description: string } {
  if (!blockId) {
    return {
      name: 'Unknown Section',
      description: `Unknown Section at position ${position}`
    }
  }

  // Handle hyphenated IDs (e.g., "feature-block-1")
  if (blockId.includes('-')) {
    const firstWord = blockId.split('-')[0]
    return {
      name: firstWord.charAt(0).toUpperCase() + firstWord.slice(1),
      description: `${blockId} at position ${position}`
    }
  }

  // Handle simple IDs (e.g., "image")
  return {
    name: blockId.charAt(0).toUpperCase() + blockId.slice(1),
    description: `${blockId} at position ${position}`
  }
}

//////////////////////////////////////////////////////////////////////////////

// Add these mappings for block labels to tagNames
export const blockLabelToTagName: Record<string, string> = {
  // Newsletter preset blocks - key - label, value - tagName
  '1 Section': '1 Section',
  '1/2 Section': '1/2 Section',
  '1/3 Section': '1/3 Section',
  '3/7 Section': '3/7 Section',
  Button: 'Button Section',
  Divider: 'Divider Section',

  'Text Section': 'Text Section Section',
  Image: 'Image Section',
  Quote: 'Quote Section',
  Link: 'Link Section',
  'Link Block': 'Link Block Section',
  'Grid Items': 'Grid Items Section',
  'List Items': 'List Items Section',
  //
  Video: 'Video Section',
  Map: 'Map Section',
  Header: 'Header Section',
  Footer: 'Footer Section',
  // Tailwind blocks (using block IDs) key - id, value - tagName
  b1s: 'blog-block-1',
  b2s: 'blog-block-2',
  b3s: 'blog-block-3',
  b4s: 'blog-block-4',
  b5s: 'blog-block-5',
  c1s: 'contact-block-1',
  c2s: 'contact-block-2',
  c3s: 'contact-block-3',
  d1s: 'content-block-1',
  d2s: 'content-block-2',
  d3s: 'content-block-3',
  d4s: 'content-block-4',
  d5s: 'content-block-5',
  d6s: 'content-block-6',
  d7s: 'content-block-7',
  d8s: 'content-block-8',
  a1s: 'cta-block-1',
  a2s: 'cta-block-2',
  a3s: 'cta-block-3',
  a4s: 'cta-block-4',
  e1s: 'commerce-block-1',
  e2s: 'commerce-block-2',
  e3s: 'commerce-block-3',
  f1s: 'feature-block-1',
  f2s: 'feature-block-2',
  f3s: 'feature-block-3',
  f4s: 'feature-block-4',
  f5s: 'feature-block-5',
  f6s: 'feature-block-6',
  f7s: 'feature-block-7',
  f8s: 'feature-block-8',
  z1s: 'footer-block-1',
  z2s: 'footer-block-2',
  z3s: 'footer-block-3',
  z4s: 'footer-block-4',
  z5s: 'footer-block-5',
  g1s: 'gallery-block-1',
  g2s: 'gallery-block-2',
  g3s: 'gallery-block-3',
  h1s: 'header-block-1',
  h2s: 'header-block-2',
  h3s: 'header-block-3',
  h4s: 'header-block-4',
  r1s: 'hero-block-1',
  r2s: 'hero-block-2',
  r3s: 'hero-block-3',
  r4s: 'hero-block-4',
  r5s: 'hero-block-5',
  r6s: 'hero-block-6',
  p1s: 'pricing-block-1',
  p2s: 'pricing-block-2',
  s1s: 'statistic-block-1',
  s2s: 'statistic-block-2',
  s3s: 'statistic-block-3',
  q1s: 'step-block-1',
  q2s: 'step-block-2',
  q3s: 'step-block-3',
  t1s: 'team-block-1',
  t2s: 'team-block-2',
  t3s: 'team-block-3',
  m1s: 'testimonial-block-1',
  m2s: 'testimonial-block-2',
  m3s: 'testimonial-block-3',
  // Forms plugin - key - label, value - tagName
  Form: 'Form Section',
  Input: 'Input Section',
  Textarea: 'Textarea Section',
  Select: 'Select Section',
  // 'Button': 'Button Section',
  Label: 'Label Section',
  Checkbox: 'Checkbox Section',
  Radio: 'Radio Section',

  // Custom  Slider component - key - label, value - tagName
  'Slider Section': 'Slider Section'
}

// Helper function to get tagName from block label or ID
export function getTagNameFromBlock(blockLabelOrId: string): string {
  return blockLabelToTagName[blockLabelOrId] || blockLabelOrId
}
