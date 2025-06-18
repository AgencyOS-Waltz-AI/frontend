import { Editor } from 'grapesjs'
import { SVG_ICONS } from './iconSvgs'

/**
 * Configure the editor UI with all buttons and panels
 */
export function setupEditorUI(
  editor: Editor,
  openSignupModal?: () => void,
  onPublish?: (editor: Editor) => void
) {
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
  setupSpecialButtons(
    editor,
    specialButtonsContainer,
    openSignupModal,
    onPublish
  )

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
    id: 'device-tablet',
    command: 'set-device-tablet',
    label: SVG_ICONS.tablet,
    attributes: { title: 'Tablet View', 'data-group': 'device' }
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
    run: function(editor) {
      // First apply custom preview CSS to ensure fullscreen in preview mode
      const styleEl = document.createElement('style');
      styleEl.id = 'gjs-preview-fullscreen-style';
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
      `;
      document.head.appendChild(styleEl);
      
      // Then run the core preview command
      editor.runCommand('core:preview');
    },
    stop: function(editor) {
      // Remove the custom preview styles when exiting preview mode
      const styleEl = document.getElementById('gjs-preview-fullscreen-style');
      if (styleEl) {
        styleEl.remove();
      }
      
      // Run the core stop command
      editor.stopCommand('core:preview');
    }
  });

  editor.BlockManager.add('h2-block', {
    label: 'Heading',
    content: '<h1>Hi</h1>'
  })

   
   editor.Panels.addButton('options', {
    id: 'preview',
    command: 'preview',
    label: SVG_ICONS.eye,
    attributes: { title: 'Preview' }
  })

  editor.Panels.removeButton('options', 'fullscreen')
  editor.Commands.add('fullscreen', {
    run: function(editor) {
      // Create a style element for fullscreen mode
      const styleEl = document.createElement('style');
      styleEl.id = 'gjs-fullscreen-style';
      styleEl.innerHTML = `
        .gjs-cv-canvas {
          left: 0 !important;
          width: 100% !important;
          z-index: 99;
        }
      `;
      document.head.appendChild(styleEl);
      
      // Run the core fullscreen command
      editor.runCommand('core:fullscreen');
    },
    stop: function(editor) {
      // Remove the fullscreen styles when exiting
      const styleEl = document.getElementById('gjs-fullscreen-style');
      if (styleEl) {
        styleEl.remove();
      }
      
      // Stop the core command
      editor.stopCommand('core:fullscreen');
    }
  });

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

  editor.Panels.addButton('options', {
    id: 'export-code',
    command: 'export-template',
    label: SVG_ICONS.code,
    attributes: { title: 'Export Code' }
  })

  editor.Panels.removeButton('options', 'canvas-clear')
  editor.Panels.addButton('options', {
    id: 'canvas-clear',
    command: 'core:canvas-clear',
    label: SVG_ICONS.trash,
    attributes: { title: 'Clear Canvas' }
  })
}

/**
 * Setup special buttons (Walter, Publish) that need specific positioning
 */
function setupSpecialButtons(
  editor: Editor,
  container: HTMLElement,
  openSignupModal?: () => void,
  onPublish?: (editor: Editor) => void
) {
  // Setup Walter button
  // editor.Panels.addButton('options', {
  //   id: 'ask-walter',
  //   className: 'ask-walter-btn',
  //   command: 'ask-walter-command',
  //   attributes: { title: 'Ask Walter', 'data-group': 'special' },
  //   label: '<span class="ask-walter-icon"></span> Ask Walter',
  // });

  // editor.Commands.add('ask-walter-command', {
  //   run: () => {
  //     if (typeof openSignupModal === 'function') {
  //       openSignupModal();
  //     }
  //   }
  // });

  // Setup Publish button
  editor.Panels.addButton('options', {
    id: 'publish-button',
    className: 'publish-btn',
    command: 'publish-command',
    attributes: { title: 'Publish', 'data-group': 'special' },
    label: 'Publish'
  })

  editor.Commands.add('publish-command', {
    run: editor => {
      console.log('Publishing website...')
      if (typeof onPublish === 'function') {
        onPublish(editor)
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
          '.gjs-pn-btn:not(.ask-walter-btn):not(.publish-btn)'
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

/**
 * Move the views panel buttons to the left side
 */
function moveViewsButtonsToLeft(editor: Editor, container: HTMLElement) {
  // Use a MutationObserver to detect when views buttons are ready
  const observer = new MutationObserver((mutations, observer) => {
    const viewsPanel = editor.getContainer()?.querySelector('.gjs-pn-views')
    if (viewsPanel) {
      const viewButtons = viewsPanel.querySelectorAll('.gjs-pn-btn')
      if (viewButtons.length > 0) {
        // We found the buttons, stop observing
        observer.disconnect()

        // Move the buttons to our container
        viewButtons.forEach(btn => {
          container.appendChild(btn)
        })

        // Hide the original container
        const viewsPanelButtons = viewsPanel.querySelector('.gjs-pn-buttons')
        if (viewsPanelButtons) {
          ;(viewsPanelButtons as HTMLElement).style.display = 'none'
        }
      }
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
