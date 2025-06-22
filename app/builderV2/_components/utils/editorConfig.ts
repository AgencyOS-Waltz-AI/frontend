// app/builderV2/_components/utils/editorConfig.ts
import { Editor } from 'grapesjs'
import { getPresetNewsLetter } from '../blocks/basic/getPresetNewsLetter'
import customFormPlugin from '../blocks/forms'
import wrappedGJSForms from '../blocks/forms/wrappedGJSForms'
import FormPlugin from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/FormsPlugin'
import plugin from 'grapesjs-tailwind'
import { registerAllBlocks } from '../blocks'
import { addCustomStyles } from './customStyles'
import { loadEditorContent } from './editorSave'
import { PageData } from '../types'
import { StripeButtonPlugin } from '../blocks/stripe'
import buildFetchTagsCallback from './createFetchTagsCallback'
import animationPlugin from './animationPlugin'
import {
  handleScrollAnimations,
  importContentWithAnimations,
  processAnimationsAndInteractions,
  setupAnimationCommands,
  setupAnimationHandlers,
  patchEditorSetComponents
} from './animationUtils'
import { WhoopGoBlockManager } from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/blocks/whoopgo'
import parserPostCSS from 'grapesjs-parser-postcss'
import { CalendarButtonPlugin } from '../blocks/calander'

/**
 * Update section positions and ensure all sections have required attributes
 */

function updateSectionPositions(editor: Editor) {
  const wrapper = editor.getWrapper()
  if (!wrapper) return

  const topLevelComponents = wrapper.components().filter(comp => {
    const parent = comp.parent()
    return Boolean(
      parent &&
        (parent.get('tagName') === 'wrapper' ||
          parent.get('tagName') === 'body')
    )
  })

  topLevelComponents.forEach((component, index) => {
    const attributes = component.getAttributes()
    const sectionName = attributes['data-section-name']
    const blockId = component.get('blockId') || component.get('type')
    const tagName = 'Section Block' // Default tagName

    // Check if it's a WhoopGo component
    if (
      sectionName &&
      /^(whoopgo-|saas- |simple-saas-|other-template-)/.test(sectionName)
    ) {
      const templateType = sectionName.split('-')[0]
      component.addAttributes({
        'data-section-position': (index + 1).toString(),
        'data-section-type': templateType,
        'data-is-section': 'true',
        'data-block-id': blockId,
        tagName: `${templateType.charAt(0).toUpperCase() + templateType.slice(1)} ${tagName}`
      })
    } else {
      // Handle regular sections
      if (attributes['attribute-for-section'] !== 'true') {
        component.addAttributes({
          'data-section-position': (index + 1).toString(),
          'data-section-type': component.get('type'),
          'data-is-section': 'true',
          'data-block-id': blockId,
          tagName: tagName
        })
      }
    }
  })
}

/**
 * Initialize the GrapesJS editor with all plugins and configuration
 */
export async function initializeEditor(
  container: HTMLElement,
  landingPageId?: string,
  currentGeneratedPage?: string,
  fetchTagsCallback?: (query: string) => void,
  content?: string,
  customFields?: { value: string; label: string }[]
): Promise<Editor> {
  const grapesjs = (await import('grapesjs')).default

  /** load plugins AFTER GrapesJS */
  await Promise.all([
    import('grapesjs-preset-webpage'),
    import('grapesjs-preset-newsletter'),
    import('grapesjs-plugin-forms'),
    import('grapesjs-parser-postcss'),
    import('grapesjs-tailwind'),
    import('grapesjs-mjml')
  ])

  /* create the studio */
  const editor = grapesjs.init({
    container: container,
    height: '100vh',
    fromElement: false,
    plugins: [
      'gjs-preset-webpage',
      'gjs-preset-newsletter',
      'gjs-plugin-forms',
      'grapesjs-parser-postcss',
      'grapesjs-tailwind',
      'grapesjs-mjml',
      editor => getPresetNewsLetter(editor),
      editor =>
        customFormPlugin(
          editor,
          fetchTagsCallback
            ? buildFetchTagsCallback([])
            : buildFetchTagsCallback([])
        ),
      editor => FormPlugin(editor, customFields || []),
      editor => new StripeButtonPlugin(editor),
      editor => animationPlugin(editor),
      editor => new WhoopGoBlockManager(editor),
      editor => new CalendarButtonPlugin(editor),
      plugin,
      parserPostCSS
    ],
    canvas: {
      styles: [
        'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css',
        'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css',
        'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css',
        // Add additional animation libraries
        'https://unpkg.com/aos@next/dist/aos.css', // AOS animations
        'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css'
      ],
      scripts: [
        'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js',
        'https://unpkg.com/aos@next/dist/aos.js'
      ]
    },
    storageManager: {
      id: `gjs-${landingPageId || 'default'}-${currentGeneratedPage || 'home'}`,
      autosave: false,
      autoload: true,
      type: 'local'
    }
  })

  
  setupAnimationHandlers(editor, content);
  
  setupAnimationCommands(editor);
  
  // patchEditorSetComponents(editor);
  // Add section observer
  editor.on('component:add component:remove component:move', () => {
    updateSectionPositions(editor)
  })

  setupAnimationHandlers(editor, content)

  setupAnimationCommands(editor)

  patchEditorSetComponents(editor)

  addCustomStyles(editor)

  registerAllBlocks(editor)

  editor.on('component:create', comp => {
    const type = comp.get('type')
    if (type === 'row' || type === 'cell') {
      const uid = `${type}-${comp.cid}`
      comp.addClass(uid)
      comp
        .getSelectors()
        .forEach(
          (sel: {
            getFullName(): string
            set(key: string, value: number): void
          }) => {
            if (sel.getFullName() === `.gjs-${type}`) sel.set('private', 1)
          }
        )
    }
  })

  editor.Panels.addButton('options', {
    id: 'open-blocks',
    className: 'fa fa-plus',
    command: 'open-blocks',
    attributes: { title: 'Add element' }
  })

  editor.on('component:add', component => {
    const parent = component.parent()
    const isRootLevel =
      parent &&
      (parent.get('tagName') === 'wrapper' || parent.get('tagName') === 'body')

    if (!isRootLevel) return

    const componentTag = component.get('tagName')?.toLowerCase()
    const isValidSectionTag =
      componentTag && ['nav', 'section', 'footer'].includes(componentTag)

    if (!isValidSectionTag) return

    const existingAttributes = component.getAttributes()
    const existingSectionName = existingAttributes['data-section-name']

    if (
      existingSectionName?.startsWith('whoopgo-') ||
      existingSectionName?.startsWith('saas-') ||
      existingSectionName?.startsWith('simple-saas-')
    ) {
      const templateType = existingSectionName.split('-')[0]
      component.addAttributes({
        'data-section-id': Date.now().toString(36),
        'data-is-section': 'true',
        'data-section-name': existingSectionName,
        'data-section-type': templateType,
        tagName: `${templateType.charAt(0).toUpperCase() + templateType.slice(1)} Section`
      })
    } else {
      // Handle regular sections
      const blockId = component.get('blockId') || component.get('type')
      const blockMetadata = { name: blockId, description: `${blockId} section` }

      if (blockId) {
        const sectionName =
          blockMetadata?.name ||
          blockId
            .split('-')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ')
        const sectionDescription =
          blockMetadata?.description || `${blockId} section`

        component.addAttributes({
          'data-block-id': blockId,
          'data-section-name': sectionName,
          'data-section-id': Date.now().toString(36),
          'data-section-description': sectionDescription,
          'data-section-type': blockId,
          'data-section-category': 'Sections',
          'data-is-section': 'true'
        })
      }
    }
  })

  return editor
}

/**
 * Load content into the editor from saved data or provided content
 */
export async function loadEditorData(
  editor: Editor,
  existingPage?: PageData,
  content?: string
) {
  if (existingPage?.pageId) {
    const loaded = await loadEditorContent(editor, existingPage.pageId)
    if (loaded) {
      const currentContent =
        editor.getHtml() + '<style>' + editor.getCss() + '</style>'
      processAnimationsAndInteractions(editor, currentContent)
      setTimeout(() => {
        handleScrollAnimations(editor)
      }, 300)
      return true
    } else if (content) {
      importContentWithAnimations(editor, content)
      return true
    }
  } else if (content) {
    importContentWithAnimations(editor, content)
    return true
  }
  return false
}
