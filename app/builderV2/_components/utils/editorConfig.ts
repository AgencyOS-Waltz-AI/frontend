import { BlockProperties, Editor } from 'grapesjs'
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
import { CalendarButtonPlugin } from '../blocks/calander'
import SectionEditPlugin from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/SectionEditPlugin'
import AIEditPlugin from '@/lib/ai-edit-plugin'
import buttonsPlugin from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/ButtonsPlugin'
import HeadingPlugin from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/HeaderPlugin'
import PasteSanitizerPlugin from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/PasteSanitizerPlugin'
import videoPlugin from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/VideoPlugin'
import rulersPlugin from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/RulersPlugin'
import StyleBgPlugin from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/StyleBgPlugin'
import ListItemPlugin from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/ListItemPlugin'
import { initializeFunnelTracking } from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/FunnelTrackingSystem';
import GrapejsDropers from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/GrapejsDropers'
import { setupWindowEvents, addThemeToggleComponents } from './windowEvent';
import { uploadImageToSupabase } from '@/app/(main)/crm/builderV2/_components/utils/imageUpload'
import imageUrlPlugin from './imageUrlPlugin'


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
  customFields?: { value: string; label: string }[],
  openSignupModal?: () => void
): Promise<Editor> {
  const flexboxPlugin = (await import('@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/FlexboxPlugin')).default
  const { FLEXBOX_PLUGIN_ID } = await import('@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/FlexboxPlugin')
  const swiperPlugin = (await import('@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/swiper')).default
  const presetNewsletter = (await import('grapesjs-preset-newsletter')).default
  const plugin = (await import('grapesjs-tailwind')).default
  const parserPostCSS = (await import('grapesjs-parser-postcss')).default
  const grapesjs = (await import('grapesjs')).default
  // const gjsPresetWebpage = (await import('grapesjs-preset-webpage')).default;
  // const gjsPresetNewsletter = (await import('grapesjs-preset-newsletter')).default;
  // const gjsPluginForms = (await import('grapesjs-plugin-forms')).default;
  // const grapesjsParserPostcss = (await import('grapesjs-parser-postcss')).default;
  // const grapesjsTailwind = (await import('grapesjs-tailwind')).default;
  // const grapesjsMjml = (await import('grapesjs-mjml')).default;

  /* create the studio */
  const editor = grapesjs.init({
    container: container,
    height: '100vh',
    fromElement: false,
    canvas: {
      styles: [
        // 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css',
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css'
      ]
    },
    plugins: [
      // gjsPluginForms,
      // gjsPresetWebpage,
      // gjsPresetNewsletter,
      // grapesjsParserPostcss,
      // grapesjsTailwind,
      // grapesjsMjml,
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
      // plugin,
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
      buttonsPlugin,
      HeadingPlugin,
      PasteSanitizerPlugin,
      videoPlugin,
      rulersPlugin,
      StyleBgPlugin,
      ListItemPlugin,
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
      id: `gjs-${landingPageId || 'default'}-${currentGeneratedPage || 'home'}`,
      type: 'local',
      autoload: true,
      autosave: false,
      stepsBeforeSave: 1
    },
  })

  const windowEvents = setupWindowEvents(editor);
  windowEvents.attach();

  initializeFunnelTracking(editor, {
    autoAssignIds: true,
    warnOnMissingIds: true,
    trackableTypes: [
      'button',
      'link-button',
      'social-button',
      'modal-button',
      'accordion-button',
      'input',
      'form',
      'custom-form',
      'link'
    ]
  })

  GrapejsDropers(editor)

  addThemeToggleComponents(editor);

  if (typeof openSignupModal === 'function') {
    editor.Commands.add('ai-edit-command', {
      run: () => {
        openSignupModal();
        return false;
      }
    });
    
    editor.Commands.add('section-edit', {
      run: () => {
        openSignupModal();
        return false;
      }
    });
  }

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
