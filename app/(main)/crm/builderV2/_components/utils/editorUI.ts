import { Editor } from 'grapesjs'
import { SVG_ICONS } from './iconSvgs'
import {
  deletePage,
  getAllPagesByLandingId
} from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_actions/actions'
import { PageData } from '../types'
import { loadEditorContent, updateEditorPageId } from './editorSave'

// Define the type for the pages response
interface PagesResponse {
  success: boolean
  data?: PageData[]
  error?: string
}

// Define extended Editor interface with custom properties
interface ExtendedEditor extends Editor {
  allPages?: PagesResponse
  selectedDropdownPage?: string
}

// Define the button model interface
interface ButtonModel {
  set: (property: string, value: string) => void
  get: (property: string) => string | number | boolean | undefined
}

/**
 * Configure the editor UI with all buttons and panels
 */
export function setupEditorUI(editor: Editor, onSave?: () => void) {
  // Create a single parent container for all toolbar elements
  const toolbarContainer = document.createElement('div')
  toolbarContainer.className = 'toolbar-container'

  // Create individual group containers
  const leftGroup = document.createElement('div')
  leftGroup.className = 'toolbar-left-group'

  const centerGroup = document.createElement('div')
  centerGroup.className = 'toolbar-center-group'

  const rightGroup = document.createElement('div')
  rightGroup.className = 'toolbar-right-group'

  // Create a container for the editor icons on the right side
  const editorIconsContainer = document.createElement('div')
  editorIconsContainer.className = 'editor-icons-container'
  rightGroup.appendChild(editorIconsContainer)

  // Create a container for special buttons (Walter, Publish)
  const specialButtonsContainer = document.createElement('div')
  specialButtonsContainer.className = 'special-buttons-container'
  rightGroup.appendChild(specialButtonsContainer)

  // Create a back button for the left group
  const backButton = document.createElement('span')
  backButton.className = 'gjs-pn-btn'
  backButton.title = 'Go Back'
  backButton.innerHTML = `<img src="/images/sign-out.svg" alt="Back" style="display: block; max-width: 22px">`
  backButton.addEventListener('click', () => {
    window.history.back()
  })

  // Create a device container for the left group
  const deviceContainer = document.createElement('div')
  deviceContainer.className = 'device-buttons-container'

  // Clear and setup left group with only back button and device container
  leftGroup.innerHTML = ''
  leftGroup.appendChild(backButton)
  leftGroup.appendChild(deviceContainer)

  // Add orange-AI to center group
  const orangeAIContainer = document.createElement('div')
  orangeAIContainer.className = 'orange-ai-container'
  orangeAIContainer.innerHTML = `<img src="/images/waltzLogoSm.svg" alt="Waltz AI" style="height: 24px;">`
  centerGroup.innerHTML = '' // Clear center group first
  centerGroup.appendChild(orangeAIContainer)

  // Setup panels and buttons
  hideDefaultDevicesPanel(editor)
  setupDeviceButtons(editor)
  setupToolbarButtons(editor)
  setupSpecialButtons(editor, specialButtonsContainer, onSave)

  // Move device buttons to deviceContainer in left group
  moveDeviceButtonsToLeft(editor, deviceContainer)
  // Move editor buttons to right group
  moveEditorButtons(editor, editorIconsContainer)
  moveSaveButton(editor, editorIconsContainer)

  // Add responsive structure handling
  ensureResponsiveStructure(editor)
  // Hide views panel buttons instead of moving them
  hideViewsPanelButtons(editor)

  // Organize toolbar
  organizeToolbar(editor, toolbarContainer, leftGroup, centerGroup, rightGroup)
}

const showLoader = () => {
  if (document.getElementById('grapesjs-loader')) return

  const loader = document.createElement('div')
  loader.id = 'grapesjs-loader'
  loader.style.position = 'fixed'
  loader.style.top = '0'
  loader.style.left = '0'
  loader.style.right = '0'
  loader.style.bottom = '0'
  loader.style.background = 'rgba(255,255,255,0.8)'
  loader.style.zIndex = '9999'
  loader.style.display = 'flex'
  loader.style.alignItems = 'center'
  loader.style.justifyContent = 'center'

  loader.innerHTML = `
            <div style="position: relative; width: 128px; height: 128px;">
              <div style="
                position: absolute;
                width: 64px; height: 64px;
                border-radius: 50%;
                background: #f97316;
                animation: bounceLeft 2.5s ease-in-out infinite;
              "></div>
              <div style="
                position: absolute;
                width: 64px; height: 64px;
                border-radius: 50%;
                background: white;
                left: 0;
                animation: bounceRight 2.5s ease-in-out infinite;
                box-shadow: 0 8px 32px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -1px 0 rgba(255,255,255,0.2);
              "></div>
            </div>
            <style>
              @keyframes bounceLeft {
                0% { transform: translateX(0px);}
                20% { transform: translateX(72px);}
                45% { transform: translateX(72px);}
                65% { transform: translateX(0px);}
                90% { transform: translateX(0px);}
                100% { transform: translateX(0px);}
              }
              @keyframes bounceRight {
                0% { transform: translateX(72px);}
                20% { transform: translateX(0px);}
                45% { transform: translateX(0px);}
                65% { transform: translateX(72px);}
                90% { transform: translateX(72px);}
                100% { transform: translateX(72px);}
              }
            </style>
          `
  document.body.appendChild(loader)
}

const hideLoader = () => {
  const loader = document.getElementById('grapesjs-loader')
  if (loader) loader.remove()
}
/**
 * Set up device view buttons (desktop, tablet, mobile)
 */
function setupDeviceButtons(editor: Editor) {
  editor.Panels.addButton('commands', {
    id: 'device-desktop',
    command: 'set-device-desktop',
    label: SVG_ICONS.desktop,
    attributes: { title: 'Desktop View', 'data-group': 'device' },
    active: true
  })
  editor.Panels.addButton('commands', {
    id: 'device-mobile',
    command: 'set-device-mobile',
    label: SVG_ICONS.mobile,
    attributes: { title: 'Mobile View', 'data-group': 'device' }
  })
}

function moveDeviceButtonsToLeft(editor: Editor, container: HTMLElement) {
  // Use a MutationObserver to detect when command buttons are ready
  const observer = new MutationObserver((mutations, observer) => {
    const commandsPanel = editor
      .getContainer()
      ?.querySelector('.gjs-pn-commands')
    if (commandsPanel) {
      const deviceButtons = commandsPanel.querySelectorAll(
        '[data-group="device"]'
      )

      if (deviceButtons && deviceButtons.length > 0) {
        // We found the device buttons, stop observing
        observer.disconnect()

        // Move the device buttons to our container
        deviceButtons.forEach(btn => {
          btn.remove() // Remove from original location
          container.appendChild(btn)
        })
      }
    }
  })

  // Start observing the editor container for changes
  observer.observe(editor.getContainer() as Node, {
    childList: true,
    subtree: true
  })
}

function hideDefaultDevicesPanel(editor: Editor) {
  editor.on('load', () => {
    const defaultDevicesPanel = editor
      .getContainer()
      ?.querySelector('.gjs-pn-devices-c')
    if (defaultDevicesPanel) {
      ;(defaultDevicesPanel as HTMLElement).style.display = 'none'
    }
  })
}

/**
 * Set up toolbar buttons (preview, fullscreen, import, export, clear)
 */
function setupToolbarButtons(editor: Editor) {
  editor.Panels.removeButton('options', 'open-blocks') // Add this line to remove the plus icon
  editor.Panels.removeButton('options', 'preview')
  editor.Commands.add('preview', {
    run: function (editor) {
      // First apply custom preview CSS to ensure fullscreen in preview mode
      const styleEl = document.createElement('style')
      styleEl.id = 'gjs-preview-fullscreen-style'
      styleEl.innerHTML = `
        .gjs-cv-canvas {
          left: 0 !important;
          width: 100% !important;
          z-index: 99;
        }
  
        /* Hide chatbot in preview mode */
        .chatbot-responsive-width, 
        [class*="chatbot"], 
        button[class*="fixed bottom-4"] {
          display: none !important;
        }
      `
      document.head.appendChild(styleEl)

      // Then run the core preview command
      editor.runCommand('core:preview')
    },
    stop: function (editor) {
      // Remove the custom preview styles when exiting preview mode
      const styleEl = document.getElementById('gjs-preview-fullscreen-style')
      if (styleEl) {
        styleEl.remove()
      }

      // Run the core stop command
      editor.stopCommand('core:preview')
    }
  })

  editor.Panels.addButton('options', {
    id: 'preview',
    command: 'preview',
    label: SVG_ICONS.eye,
    attributes: { title: 'Preview' }
  })

  editor.Panels.removeButton('options', 'fullscreen')
  editor.Commands.add('fullscreen', {
    run: function (editor) {
      // Create a style element for fullscreen mode
      const styleEl = document.createElement('style')
      styleEl.id = 'gjs-fullscreen-style'
      styleEl.innerHTML = `
        .gjs-cv-canvas {
          left: 0 !important;
          width: 100% !important;
          z-index: 99;
        }
      `
      document.head.appendChild(styleEl)

      // Run the core fullscreen command
      editor.runCommand('core:fullscreen')
    },
    stop: function (editor) {
      // Remove the fullscreen styles when exiting
      const styleEl = document.getElementById('gjs-fullscreen-style')
      if (styleEl) {
        styleEl.remove()
      }

      // Stop the core command
      editor.stopCommand('core:fullscreen')
    }
  })

  editor.Panels.addButton('options', {
    id: 'fullscreen',
    command: 'fullscreen',
    label: SVG_ICONS.fullscreen,
    attributes: { title: 'Fullscreen' }
  })

  editor.Panels.removeButton('options', 'gjs-open-import-template')

  editor.Panels.removeButton('options', 'export-template')
  editor.Panels.addButton('options', {
    id: 'import-template',
    command: 'gjs-open-import-template',
    label: SVG_ICONS.download,
    attributes: { title: 'Import Template' }
  })

  editor.Panels.removeButton('options', 'canvas-clear')
  editor.Panels.addButton('options', {
    id: 'canvas-clear',
    command: 'core:canvas-clear',
    label: SVG_ICONS.trash,
    attributes: { title: 'Clear Canvas' }
  })
  editor.Panels.addButton('options', [
    {
      id: 'code-button',
      className: 'gjs-pn-btn',
      label: `<svg style="display: block; max-width: 22px" viewBox="0 0 24 24">
                <path fill="currentColor" d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"></path>
              </svg>`,
      attributes: { title: 'View/Update HTML' },
      command: async (editor: Editor) => {
        const modal = editor.Modal
        const container = document.createElement('div')

        const textarea = document.createElement('textarea')
        textarea.value = editor.getHtml()
        textarea.style.cssText = `
              width: 100%;
              height: 250px;
              padding: 15px;
              margin-bottom: 15px;
              background-color: #1e293b;
              color: #e2e8f0;
              font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', 'Consolas', monospace;
              font-size: 14px;
              line-height: 1.5;
              border: none;
              border-radius: 4px;
              resize: vertical;
            `

        const updateButton = document.createElement('button')
        updateButton.innerHTML = 'Update HTML'
        updateButton.style.cssText = `
              background-color: #E84E36 !important;
              color: white !important;
              padding: 6px 16px !important;
              border-radius: 50px !important;
              font-weight: 500 !important;
              font-size: 14px !important;
              height: 36px !important;
              line-height: 20px !important;
              min-width: 120px !important;
              box-shadow: 0 1px 3px rgba(0,0,0,0.2) !important;
            `

        // Update HTML when clicked
        updateButton.onclick = () => {
          editor.setComponents(textarea.value)
          modal.close()
        }

        container.appendChild(textarea)
        container.appendChild(updateButton)

        modal.setTitle('HTML Code')
        modal.setContent(container)
        modal.open()
      }
    }
  ])
}

/**
 * Setup special buttons (Walter, Publish) that need specific positioning
 */
function setupSpecialButtons(
  editor: Editor,
  container: HTMLElement,
  onSave?: () => void
) {
  editor.Panels.addButton('options', {
    id: 'save-button',
    className: 'publish-btn',
    command: 'save-command',
    attributes: { title: 'Save', 'data-group': 'special' },
    label: 'Save'
  })

  editor.Commands.add('save-command', {
    run: () => {
      // console.log('Saving template...')
      if (typeof onSave === 'function') {
        onSave?.()
      }
    }
  })

  // Move special buttons to container
  const observer = new MutationObserver((mutations, observer) => {
    const optionsPanel = editor
      .getContainer()
      ?.querySelector('.gjs-pn-options .gjs-pn-buttons')
    if (optionsPanel) {
      const specialButtons = Array.from(
        optionsPanel.querySelectorAll(
          '.gjs-pn-btn.ask-walter-btn, .gjs-pn-btn.publish-btn'
        )
      )

      if (specialButtons.length > 0) {
        observer.disconnect()

        // Move special buttons to their container
        specialButtons.forEach(btn => {
          btn.remove()
          container.appendChild(btn)
        })
      }
    }
  })

  observer.observe(editor.getContainer() as Node, {
    childList: true,
    subtree: true
  })
}

/**
 * Move editor UI buttons (from dotted square to save) into a container
 */
function moveEditorButtons(editor: Editor, container: HTMLElement) {
  const observer = new MutationObserver((mutations, observer) => {
    const optionsPanel = editor
      .getContainer()
      ?.querySelector('.gjs-pn-options .gjs-pn-buttons')
    if (optionsPanel) {
      // Target all buttons except the special ones (Ask Walter, Publish)
      const editorButtons = Array.from(
        optionsPanel.querySelectorAll(
          '.gjs-pn-btn:not(.ask-walter-btn):not(.save-btn)'
        )
      )

      if (editorButtons.length > 0) {
        observer.disconnect()

        // Move editor buttons to the container
        editorButtons.forEach(btn => {
          btn.remove()
          container.appendChild(btn)
        })
      }
    }
  })

  observer.observe(editor.getContainer() as Node, {
    childList: true,
    subtree: true
  })
}

function hideViewsPanelButtons(editor: Editor) {
  // Use a MutationObserver to detect when views buttons are ready
  const observer = new MutationObserver((mutations, observer) => {
    const viewsPanel = editor.getContainer()?.querySelector('.gjs-pn-views')
    if (viewsPanel) {
      // Hide the original container
      const viewsPanelButtons = viewsPanel.querySelector('.gjs-pn-buttons')
      if (viewsPanelButtons) {
        ;(viewsPanelButtons as HTMLElement).style.display = 'none'
        observer.disconnect()
      }
    }
  })

  // Start observing the editor container for changes
  observer.observe(editor.getContainer() as Node, {
    childList: true,
    subtree: true
  })
}

/**
 * Organize toolbar buttons into left, center, and right groups
 */
function organizeToolbar(
  editor: Editor,
  toolbarContainer: HTMLElement,
  leftGroup: HTMLElement,
  centerGroup: HTMLElement,
  rightGroup: HTMLElement
) {
  // Use a MutationObserver to detect when the commands panel is ready
  const observer = new MutationObserver((mutations, observer) => {
    const commandsPanel = editor
      .getContainer()
      ?.querySelector('.gjs-pn-commands .gjs-pn-buttons')
    if (commandsPanel) {
      // We only need to set up the toolbar structure, not move any buttons
      // as they are already moved by specific functions

      // Create the final toolbar structure
      toolbarContainer.appendChild(leftGroup)
      toolbarContainer.appendChild(centerGroup)
      toolbarContainer.appendChild(rightGroup)

      commandsPanel.innerHTML = ''
      commandsPanel.appendChild(toolbarContainer)

      observer.disconnect()
    }
  })

  // Start observing the editor container for changes
  observer.observe(editor.getContainer() as Node, {
    childList: true,
    subtree: true
  })
}

function moveSaveButton(editor: Editor, container: HTMLElement) {
  const observer = new MutationObserver((mutations, observer) => {
    const optionsPanel = editor
      .getContainer()
      ?.querySelector('.gjs-pn-options .gjs-pn-buttons')
    if (optionsPanel) {
      const saveButton = optionsPanel
        .querySelector('.fa-save')
        ?.closest('.gjs-pn-btn')

      if (saveButton) {
        observer.disconnect()

        // Move save button to editor icons container
        saveButton.remove()
        container.appendChild(saveButton)
      }
    }
  })
  observer.observe(editor.getContainer() as Node, {
    childList: true,
    subtree: true
  })
}

/**
 * Ensure imported HTML has proper responsive structure
 */
function ensureResponsiveStructure(editor: Editor) {
  editor.on('component:add', component => {
    // Check if the component is a direct child of the body
    const parent = component.parent()
    if (parent && parent.is('body')) {
      // Add responsive container if not already present
      if (
        !component.is('div') ||
        !component.getClasses().includes('container')
      ) {
        const wrapper = editor.Components.addComponent({
          type: 'div',
          classes: ['container', 'mx-auto', 'px-4'],
          components: [component]
        })
        parent.components().add(wrapper)
        component.remove()
      }
    }
  })
}
