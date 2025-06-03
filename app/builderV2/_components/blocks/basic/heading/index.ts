import type { BlockProperties, Plugin } from 'grapesjs'
import loadComponents from './loadComponents'

export interface HeadingPluginOptions {
  category?: string
  defaultTagName?: string
  labelN1?: string
  labelN2?: string
  labelN3?: string
  labelN4?: string
  labelN5?: string
  labelN6?: string
  labelBlock?: string
  labelTrait?: string
  placeholder?: string
  select?: boolean
}

const plugin: Plugin<HeadingPluginOptions> = (editor, opts = {}) => {
  const config: Required<HeadingPluginOptions> = {
    category: 'Basic',
    defaultTagName: 'h1',
    labelN1: 'One (largest)',
    labelN2: 'Two',
    labelN3: 'Three',
    labelN4: 'Four',
    labelN5: 'Five',
    labelN6: 'Six (smallest)',
    labelBlock: 'Heading',
    labelTrait: 'Size',
    placeholder: 'Insert your heading text here',
    select: true,
    ...opts
  }

  // Add components
  loadComponents(editor, config)
  
  // Add blocks
  const bm = editor.BlockManager
  const { category = 'Basic' } = opts

  const block: BlockProperties = {
    id: 'heading',
    label: 'Heading',
    media: `
      <svg viewBox="0 0 24 24">
        <path fill="currentColor" d="M4,4 H8 V20 H4 Z M16,4 H20 V20 H16 Z M4,10 H20 V14 H4 Z" />
      </svg>
    `,
    content: {
      type: 'heading',
      content: opts.placeholder,
      attributes: {
        'data-gjs-type': 'heading',
        'data-is-section': 'true',
        'data-section-name': 'Heading',
        'data-section-type': 'heading',
        'data-block-id': 'heading'
      },
      activeOnRender: true
    },
    category,
    select: true
  }

  bm.add('heading', block)

  // Define all Tailwind classes used for headings
  const headingClasses = [
    'text-4xl', 'text-3xl', 'text-2xl', 'text-xl', 'text-lg', 'text-base',
    'font-bold', 'mb-4', 'mb-3', 'mb-2', 'mb-1'
  ];

  // Hide all heading-related classes from Style Manager
  headingClasses.forEach((className: string) => {
    // Make the class private when it's added to the selector manager
    editor.on('selector:add', selector => {
      if (selector.getFullName() === className) {
        selector.set('private', true);
      }
    });

    // Also try to set existing selectors as private
    const selector = editor.SelectorManager.getAll().filter(s => 
      s.getFullName() === className
    )[0];
    
    if (selector && typeof selector.set === 'function') {
      selector.set('private', true);
    }
  });

  // Handle block add event to ensure proper selection
  editor.on('block:add', block => {
    // Set select property to true for heading blocks
    if (block.get('id') === 'heading') {
      block.set('select', true)
    }
  })

  // Handle canvas drop event to ensure proper selection
  editor.on('canvas:drop', () => {
    // After a short delay, find the component at the drop position and select it
    setTimeout(() => {
      const wrapper = editor.getWrapper()
      if (!wrapper) return

      // Find the heading component at the drop position
      const component = wrapper.find(`[data-gjs-type="heading"]`).pop()
      if (component) {
        editor.select(component)
      }
    }, 100)
  })

  // Make classes private
  const makePrivate = (className: string) => {
    const selector = editor.SelectorManager.get(className)
    if (selector && typeof selector.set === 'function') {
      selector.set('private', true)
    }
  }

  // Set component as private in selector manager
  editor.on('selector:add', selector => {
    const fullName = selector.getFullName()
    if (fullName.includes('heading')) {
      selector.set('private', true)
    }
  })
}

export default plugin