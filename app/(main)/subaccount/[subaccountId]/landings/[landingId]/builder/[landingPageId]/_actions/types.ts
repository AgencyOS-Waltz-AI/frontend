/* eslint-disable @typescript-eslint/no-explicit-any */
// May be needed for proper section name and description management
export interface BlockMetadata {
  name: string
  description: string
  category: string
}

export const blockTypes: Record<string, BlockMetadata> = {
  // grapesjs Blocks from Basic category - standalone elements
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
    name: 'Text Block',
    description: 'standalone text element',
    category: 'Basic'
  },
  link: {
    name: 'Link Block',
    description: 'Standalone link element',
    category: 'Basic'
  },
  image: {
    name: 'Image Block',
    description: 'Standalone image element',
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
    description: 'A standalone button element',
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
  'cta-block-1': {
    name: 'Call-to-action Block 1',
    description: 'An engaging block for primary calls-to-action',
    category: 'CTA'
  },
  'cta-block-2': {
    name: 'Call-to-action Block 2',
    description: 'An engaging block for primary calls-to-action',
    category: 'CTA'
  },
  'cta-block-3': {
    name: 'Call-to-action Block 3',
    description: 'An engaging block for primary calls-to-action',
    category: 'CTA'
  },
  'cta-block-4': {
    name: 'Call-to-action Block 4',
    description: 'An engaging block for primary calls-to-action',
    category: 'CTA'
  },
  'blog-block-1': {
    name: 'Blog post block 1',
    description: 'A layout optimized for blog posts',
    category: 'Blog'
  },
  'blog-block-2': {
    name: 'Blog post block 2',
    description: 'A layout optimized for blog posts',
    category: 'Blog'
  },
  'blog-block-3': {
    name: 'Blog post block 3',
    description: 'A layout optimized for blog posts',
    category: 'Blog'
  },
  'blog-block-4': {
    name: 'Blog post block 4',
    description: 'A layout optimized for blog posts',
    category: 'Blog'
  },
  'blog-block-5': {
    name: 'Blog post block 5',
    description: 'A layout optimized for blog posts',
    category: 'Blog'
  },
  'contact-block-1': {
    name: 'Contact block 1',
    description: 'A contact section with form and details',
    category: 'Contact'
  },
  'contact-block-2': {
    name: 'Contact block 2',
    description: 'A contact section with form and details',
    category: 'Contact'
  },
  'contact-block-3': {
    name: 'Contact block 3',
    description: 'A contact section with form and details',
    category: 'Contact'
  },
  'content-block-1': {
    name: 'Content block 1',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  'content-block-2': {
    name: 'Content block 2',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  'content-block-3': {
    name: 'Content block 3',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  'content-block-4': {
    name: 'Content block 4',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  'content-block-5': {
    name: 'Content block 5',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  'content-block-6': {
    name: 'Content block 6',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  'content-block-7': {
    name: 'Content block 7',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  'content-block-8': {
    name: 'Content block 8',
    description: 'Standard content block with text and visuals',
    category: 'Content'
  },
  // E-commerce Blocks
  'commerce-block-1': {
    name: 'E-commerce block 1',
    description: 'Showcase a single product with description and pricing',
    category: 'Commerce'
  },
  'commerce-block-2': {
    name: 'E-commerce block 2',
    description: 'Showcase a single product with description and pricing',
    category: 'Commerce'
  },
  'commerce-block-3': {
    name: 'E-commerce block 3',
    description: 'Showcase a single product with description and pricing',
    category: 'Commerce'
  },
  'feature-block-1': {
    name: 'Feature block 1',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  'feature-block-2': {
    name: 'Feature block 2',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  'feature-block-3': {
    name: 'Feature block 3',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  'feature-block-4': {
    name: 'Feature block 4',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  'feature-block-5': {
    name: 'Feature block 5',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  'feature-block-6': {
    name: 'Feature block 6',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  'feature-block-7': {
    name: 'Feature block 7',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  'feature-block-8': {
    name: 'Feature block 8',
    description: 'A block to highlight features or benefits',
    category: 'Features'
  },
  'gallery-block-1': {
    name: 'Gallery block 1',
    description: 'A block to showcase images in a gallery format',
    category: 'Gallery'
  },
  'gallery-block-2': {
    name: 'Gallery block 2',
    description: 'A block to showcase images in a gallery format',
    category: 'Gallery'
  },
  'gallery-block-3': {
    name: 'Gallery block 3',
    description: 'A block to showcase images in a gallery format',
    category: 'Gallery'
  },
  'header-block-1': {
    name: 'Header block 1',
    description: 'A block to showcase images in a gallery format',
    category: 'Header'
  },
  'header-block-2': {
    name: 'Header block 2',
    description: 'A block to showcase images in a gallery format',
    category: 'Header'
  },
  'header-block-3': {
    name: 'Header block 3',
    description: 'A block to showcase images in a gallery format',
    category: 'Header'
  },
  'header-block-4': {
    name: 'Header block 4',
    description: 'A block to showcase images in a gallery format',
    category: 'Header'
  },
  'testimonial-block-1': {
    name: 'Testimonial block 1',
    description: 'A block to showcase testimonials',
    category: 'Testimonials'
  },
  'testimonial-block-2': {
    name: 'Testimonial block 2',
    description: 'A block to showcase testimonials',
    category: 'Testimonials'
  },
  'testimonial-block-3': {
    name: 'Testimonial block 3',
    description: 'A block to showcase testimonials',
    category: 'Testimonials'
  },
  'pricing-block-1': {
    name: 'Pricing block 1',
    description: 'A block to showcase pricing options',
    category: 'Pricing'
  },
  'pricing-block-2': {
    name: 'Pricing block 2',
    description: 'A block to showcase pricing options',
    category: 'Pricing'
  },
  'step-block-1': {
    name: 'Step block 1',
    description: 'A block to showcase steps or process',
    category: 'Steps'
  },
  'step-block-3': {
    name: 'Step block 3',
    description: 'A block to showcase steps or process',
    category: 'Steps'
  },
  'hero-block-1': {
    name: 'Hero block 1',
    description: 'A block to showcase hero content',
    category: 'Hero'
  },
  'hero-block-2': {
    name: 'Hero block 2',
    description: 'A block to showcase hero content',
    category: 'Hero'
  },
  'hero-block-3': {
    name: 'Hero block 3',
    description: 'A block to showcase hero content',
    category: 'Hero'
  },
  'hero-block-4': {
    name: 'Hero block 4',
    description: 'A block to showcase hero content',
    category: 'Hero'
  },
  'hero-block-5': {
    name: 'Hero block 5',
    description: 'A block to showcase hero content',
    category: 'Hero'
  },
  'hero-block-6': {
    name: 'Hero block 6',
    description: 'A block to showcase hero content',
    category: 'Hero'
  },
  'statistic-block-1': {
    name: 'Statistic block 1',
    description: 'A block to showcase statistics',
    category: 'Statistics'
  },
  'statistic-block-2': {
    name: 'Statistic block 2',
    description: 'A block to showcase statistics',
    category: 'Statistics'
  },
  'statistic-block-3': {
    name: 'Statistic block 3',
    description: 'A block to showcase statistics',
    category: 'Statistics'
  },
  'team-block-1': {
    name: 'Team block 1',
    description: 'A block to showcase team members',
    category: 'Team'
  },
  'team-block-2': {
    name: 'Team block 2',
    description: 'A block to showcase team members',
    category: 'Team'
  },
  'team-block-3': {
    name: 'Team block 3',
    description: 'A block to showcase team members',
    category: 'Team'
  },
  'footer-1': {
    name: 'Footer block 1',
    description: 'A block to showcase footer content',
    category: 'Footer'
  },
  'footer-2': {
    name: 'Footer block 2',
    description: 'A block to showcase footer content',
    category: 'Footer'
  },
  'footer-3': {
    name: 'Footer block 3',
    description: 'A block to showcase footer content',
    category: 'Footer'
  },
  'footer-4': {
    name: 'Footer block 4',
    description: 'A block to showcase footer content',
    category: 'Footer'
  },
  'footer-5': {
    name: 'Footer block 5',
    description: 'A block to showcase footer content',
    category: 'Footer'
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

// Add a function to get section metadata
export const getSectionMetadataFromType = (
  type: string
): BlockMetadata | null => {
  const metadata = blockTypes[type]
  if (!metadata) {
    console.warn(`No metadata found for block type: ${type}`)
    return null
  }
  return metadata
}

//////////////////////////////////////////////////////////////////////////////
