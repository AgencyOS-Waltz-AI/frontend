import { BlockProperties, Component, Editor } from 'grapesjs'
import { getPresetNewsLetter } from '../blocks/basic/getPresetNewsLetter'
import customFormPlugin from '../blocks/forms'
import FormPlugin from '../FormsPlugin'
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
import { WhoopGoBlockManager } from '../blocks/whoopgo'
import { CalendarButtonPlugin } from '../blocks/calander'
import SectionEditPlugin from '../SectionEditPlugin'
import AIEditPlugin from '@/lib/ai-edit-plugin'

import { v4 as uuid } from 'uuid'
import { blockTypes } from '../../actions/types'
import { PageFrame } from '@/app/builderV2/_components/types/grapes'
import { useToast } from '@/hooks/use-toast'
import { useCRM } from '@/context/crm-context/CRMContext'
import { uploadImageToSupabase } from './imageUpload'
import imageUrlPlugin from '@/app/builderV2/_components/utils/imageUrlPlugin'

interface Page {
  id: string
  type: string
  frames: PageFrame[]
}

interface TraitOption {
  id: string
  name: string
}

interface Trait {
  type: string
  name: string
  options?: TraitOption[]
}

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
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function findComponentByEl(rootComp: any, el: any): Component | null {
  if (rootComp.view?.el === el || rootComp.view?.el?.contains(el)) {
    return rootComp
  }

  const children = rootComp.get('components') || []
  for (let i = 0; i < children.length; i++) {
    const found = findComponentByEl(children[i], el)
    if (found) return found
  }

  return null
}

/**
 * Initialize the GrapesJS editor with all plugins and configuration
 */
export async function initializeEditor(
  container: HTMLElement,
  fetchTagsCallback?: (query: string) => void,
  content?: string,
  customFields?: { value: string; label: string }[],
  templateVariables?: { name: string; value: string }[]
): Promise<Editor> {
  const flexboxPlugin = (await import('../FlexboxPlugin')).default
  const { FLEXBOX_PLUGIN_ID } = await import('../FlexboxPlugin')
  const swiperPlugin = (await import('../swiper')).default
  const presetNewsletter = (await import('grapesjs-preset-newsletter')).default
  const plugin = (await import('grapesjs-tailwind')).default
  const parserPostCSS = (await import('grapesjs-parser-postcss')).default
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
      parserPostCSS,
      flexboxPlugin,
      plugin, // Tailwind plugin
      swiperPlugin,
      editor => {
        // This is the wrapped newsletter plugin from the old editor
        const wrappedPresetNewsletter = (editor: Editor) => {
          const category = 'Basic'
          const bm = editor.BlockManager

          // Store original add method with binding
          const originalAdd = bm.add.bind(bm)

          // Override add method to add blocks after flexbox blocks
          bm.add = (id: string, opts: BlockProperties) => {
            return originalAdd(id, {
              ...opts,
              category,
              attributes: {
                ...opts.attributes,
                order: 2
              }
            })
          }

          presetNewsletter(editor, {
            blocks: [
              'divider',
              'text',
              'text-sect',
              'image',
              'link',
              'link-block',
              'quote',
              'grid-items',
              'list-items'
            ],
            useCustomTheme: true,
            showBlocksOnLoad: true
          })

          // Restore original add method
          const style = document.createElement('style')
          style.innerHTML = `
            span.gjs-pn-btn[title="View code"],
            span[title="View code"].gjs-pn-btn {
              display: none !important;
            }
          `
          document.head.appendChild(style)
          bm.add = originalAdd
        }
        return wrappedPresetNewsletter(editor)
      },
      parserPostCSS,
      SectionEditPlugin,
      AIEditPlugin,
      editor => imageUrlPlugin(editor),
    ],
    pluginsOpts: {
      [FLEXBOX_PLUGIN_ID]: {
        flexGrid: true,
        stylePrefix: 'flexbox-',
        addBasicStyle: true,
        category: 'Layout',
        blocks: ['column1', 'column2', 'column3', 'column3-7'],
        rowHeight: 75, // Explicitly set the row height
        labelColumn1: '1 Column',
        labelColumn2: '2 Columns',
        labelColumn3: '3 Columns',
        labelColumn37: '2 Columns 3/7'
      },
      swiperComponent: {
        slidesPerView: 1,
        spaceBetween: 30,
        pagination: {
          el: '.swiper-pagination',
          clickable: true
        }
      }
    },
    assetManager: {
      uploadFile: async (e: DragEvent | InputEvent) => {
        const files =
          (e as DragEvent).dataTransfer?.files ||
          ((e.target as HTMLInputElement)?.files as FileList)
        const optimizedImages = []
  
        for (let i = 0; i < files.length; i++) {
          const file = files[i]
  
          if (!file.type.startsWith('image/')) {
            continue
          }
  
          try {
            const imageUrl = await uploadImageToSupabase(file)
            
            if (imageUrl) {
              optimizedImages.push({
                src: imageUrl,
                name: file.name,
                type: 'image',
                height: 0,
                width: 0
              })
            }
          } catch (error) {
            console.error('Error uploading image:', error)
          }
        }
  
        editor.AssetManager.add(optimizedImages)
      },
      embedAsBase64: false,
      dropzone: true,
      dropzoneContent: 'Drop images here or click to upload',
      upload: 'SKIP_UPLOAD',
      autoAdd: false
    },
    storageManager: {
      id: `gjs-default`,
      type: 'local',
      autoload: true,
      autosave: false,
      stepsBeforeSave: 1
    }
  })

  setupAnimationHandlers(editor, content)

  setupAnimationCommands(editor)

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

  editor.on('load', () => {
    if (!editor) return

    const frame = editor.Canvas.getFrameEl()
    const doc = frame.contentDocument || frame?.contentWindow?.document

    // Create and style email dropdown
    if (!doc) {
      return
    }

    const emailList = doc.createElement('div')
    emailList.id = 'email-list'
    Object.assign(emailList.style, {
      display: 'none',
      position: 'absolute',
      background: '#fff',
      border: '1px solid #ccc',
      borderRadius: '6px',
      padding: '10px',
      maxHeight: '200px',
      overflowY: 'auto',
      zIndex: '10000',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    })

    doc.body.appendChild(emailList)

    const renderEmailList = (targetEl: HTMLElement) => {
      emailList.innerHTML = ''
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      templateVariables?.forEach((email: any) => {
        const item = doc.createElement('div')
        item.textContent = email.name
        Object.assign(item.style, {
          padding: '5px 10px',
          cursor: 'pointer'
        })
        item.onmouseover = () => (item.style.background = '#f0f0f0')
        item.onmouseout = () => (item.style.background = '#fff')

        item.onclick = () => {
          emailList.style.display = 'none'

          let comp = editor.getSelected()
          if (!comp) return

          const type = comp.get('type')
          const el = comp.view?.el

          // If component is a <form>, try to find the focused element inside it
          if (type === 'form' && el) {
            // console.log('Form element:', el)

            const focused = el.querySelector(
              'input:focus, textarea:focus, [contenteditable]:focus'
            )
            // console.log('Focused element:', focused)

            if (focused) {
              const wrapper = editor.getWrapper()
              const foundComp = findComponentByEl(wrapper, focused)
              if (foundComp) {
                comp = foundComp
              } else {
                console.warn(
                  'Focused element not linked to a GrapesJS component'
                )
                return
              }
            } else {
              console.warn('No focused input inside form to insert email')
              return
            }
          }

          if (!comp) return

          const attr = comp.getAttributes()
          const elType = comp.get('type')
          const domEl = comp.view?.el
          const placeholder = `@${email.name}`
          const highlightedPlaceholder = `<span class="dynamic-placeholder">${placeholder}</span>`

          if (
            'value' in attr ||
            domEl instanceof HTMLInputElement ||
            domEl instanceof HTMLTextAreaElement
          ) {
            const currentVal =
              attr.value ||
              (domEl as HTMLInputElement | HTMLTextAreaElement).value ||
              ''
            const newVal = currentVal.replace(/@[^ ]*$/, placeholder)
            comp.addAttributes({ value: newVal })
            if (domEl) (domEl as HTMLInputElement).value = newVal
          } else if (
            domEl?.isContentEditable ||
            typeof domEl?.innerHTML === 'string'
          ) {
            const currentContent = domEl.innerHTML
            const newContent = currentContent.replace(
              /@[^ ]*$/,
              highlightedPlaceholder
            )
            comp.components(newContent)
          } else {
            try {
              const html = comp.toHTML()
              const updated = html.replace(/@[^ ]*$/, highlightedPlaceholder)
              comp.components(updated)
            } catch (e) {
              console.warn('Could not insert email in this component type.')
            }
          }
        }

        emailList.appendChild(item)
      })

      const rect = targetEl.getBoundingClientRect()
      emailList.style.top = `${rect.bottom + window.scrollY}px`
      emailList.style.left = `${rect.left + window.scrollX}px`
      emailList.style.display = 'block'
    }

    // Listen to keyup events inside canvas
    doc.addEventListener('keyup', (e: KeyboardEvent) => {
      const active = doc.activeElement as HTMLElement

      if (!active) return

      const isEditable =
        active.isContentEditable ||
        ['INPUT', 'TEXTAREA'].includes(active.tagName)

      if (!isEditable) return

      // Check if @ was typed
      if (e.key === '@') {
        renderEmailList(active)
      }
    })

    // Hide on outside click
    doc.addEventListener('click', e => {
      if (!emailList.contains(e.target as Node)) {
        emailList.style.display = 'none'
      }
    })
  })

  editor.on('component:add component:remove component:move', () => {
    const wrapper = editor?.getWrapper()

    if (!wrapper) return

    const blocks = editor?.BlockManager.getAll() ?? []

    // Check for all template types
    const whoopgoBlocks = blocks.filter(block => {
      const blockId = block?.get('id') ?? ''
      return (
        blockId.startsWith('whoopgo-') ||
        blockId.startsWith('simple-saas-') ||
        blockId.startsWith('other-template-')
      ) // Add more prefixes as needed
    })
    // const otherthanwhoopgo = blocks.filter(
    //   block => block?.get('id')?.startsWith('simple-') ?? false
    // )
    // console.log('otherthanwhoopgo', otherthanwhoopgo)

    if (whoopgoBlocks && whoopgoBlocks.length > 0) {
      const hasWhoopGoComponents =
        wrapper.find(
          '[data-section-name^="whoopgo-"], [data-section-name^="saas-"], [data-section-name^="other-template-"]'
        ).length > 0
      const topLevelComponents = wrapper
        .components()
        .filter((comp: Component) => {
          const parent = comp.parent()
          // console.log('parent', parent)
          return Boolean(
            parent &&
              (parent.get('tagName') === 'wrapper' ||
                parent.get('tagName') === 'body')
          )
        })

      topLevelComponents.forEach((component: Component, index: number) => {
        const attributes = component.getAttributes()
        const sectionName = attributes['data-section-name']
        const blockId = component.get('blockId') || component.get('type')
        const tagName = blockTypes[blockId]?.tagName || 'Section Block' // Get tagName from blockTypes

        if (hasWhoopGoComponents) {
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
          }
        } else {
          const attributes = component.getAttributes()

          if (attributes['attribute-for-section'] !== 'true') {
            const blockId = component.get('blockId') || component.get('type')
            component.addAttributes({
              'data-section-position': (index + 1).toString(),
              'data-section-type': component.get('type'),
              'data-is-section': 'true',
              'data-block-id': blockId,
              tagName: tagName
              // 'data-tag-name': tagName // Add tagName for other components
            })
          }
        }
      })
    }
  })

  editor.on('component:add', (component: Component) => {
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
        'data-section-id': uuid(),
        'data-is-section': 'true',
        'data-section-name': existingSectionName,
        'data-section-type': templateType,
        tagName: `${templateType.charAt(0).toUpperCase() + templateType.slice(1)} Section`
        // 'data-tag-name': 'WhoopGo Section' // Add tagName for WhoopGo sections
      })

      // console.log(`WhoopGo ${componentTag} processed:`, existingSectionName)
    } else {
      // Get block ID and metadata

      const blockId = component.get('blockId') || component.get('type')
      const componentType = component.get('type') as string // Force type as  string since we know it exists
      const blockMetadata = blockTypes[blockId] || blockTypes[componentType] // Remove empty object fallback

      const basicTypes = [
        'sect100',
        'sect50',
        'sect30',
        'sect37',
        'button',
        'divider',
        'text',
        'text-sect',
        'image',
        'quote',
        'link',
        'link-block',
        'grid-items',
        'list-items',
        'column1',
        'column2',
        'column3',
        'column3-7',
        'video',
        'map',
        'link-button',
        'image-button'
      ]
      const isBasicElement = basicTypes.includes(componentType)
      const isStandalone = !component.components().length // No child components

      if (isBasicElement && isStandalone) {
        // Register basic element as a section
        component.addAttributes({
          'data-block-id': componentType,
          'data-section-name':
            blockMetadata?.name ||
            `${componentType.charAt(0).toUpperCase() + componentType.slice(1)} Block`,
          'data-section-description':
            blockMetadata?.description || `Standalone ${componentType} element`,
          'data-section-type': componentType,
          'data-section-category': blockMetadata?.category || 'Basic',
          'data-is-section': 'true',
          tagName: blockMetadata?.tagName || 'Basic Block Section'
          // 'data-tag-name': blockMetadata?.tagName || 'Basic Block' // Add tagName for basic elements
        })
      } else if (blockId) {
        const componentTag = component.get('tagName')?.toLowerCase()
        const isValidSectionTag =
          componentTag && ['nav', 'section', 'footer'].includes(componentTag)

        if (!isValidSectionTag) return
        // Complex block/section
        const sectionName =
          blockMetadata?.name ||
          blockId
            .split('-')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ')

        const sectionDescription =
          blockMetadata?.description || `${blockId} section`

        // const tagName = blockMetadata?.tagName || 'Section Block'

        component.addAttributes({
          'data-block-id': blockId,
          'data-section-name': sectionName,
          'data-section-id': uuid(),
          'data-section-description': sectionDescription,
          'data-section-type': blockId,
          'data-section-category': blockMetadata?.category || 'Sections',
          'data-is-section': 'true'
          // tagName: tagName
          // 'data-tag-name': tagName // Add tagName for complex blocks
        })
      }
    }
    // Update positions for all sections
    updateSectionPositions(editor)
  })

  editor.Panels.addButton('options', {
    id: 'open-blocks',
    className: 'fa fa-plus',
    command: 'open-blocks',
    attributes: { title: 'Add element' }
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
