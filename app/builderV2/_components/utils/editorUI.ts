import { Editor } from 'grapesjs'
import { SVG_ICONS } from './iconSvgs'
import {
  deletePage,
  getAllPagesByLandingId,
  updatePageName
} from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_actions/actions'
import { PageData } from '../types'
import { loadEditorContent, updateEditorPageId } from './editorSave'
import { toast, ToastType, useToast } from '@/hooks/use-toast'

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
export function setupEditorUI(
  editor: Editor,
  openSignupModal?: () => void,
  onPublish?: (editor: Editor) => void,
  allPages?: PagesResponse,
  saveCustom?: (pages: PageData[]) => void,
  copyPage?: (pageId: string, onComplete?: () => void) => void,
  removePage?: (pageId: string, onComplete?: () => void) => void,
  onPageChange?: (pageName: string) => void,
  isPageSwitching?: React.MutableRefObject<boolean>,
  landingPageId?: string,
  toast?: ToastType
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
  orangeAIContainer.innerHTML = `<img src="/images/waltzLogoSm.svg" alt="Waltz AI" style="height: 24px; min-width: 30px;">`
  centerGroup.innerHTML = '' // Clear center group first
  centerGroup.appendChild(orangeAIContainer)

  // Setup panels and buttons
  hideDefaultDevicesPanel(editor)
  setupDeviceButtons(editor)
  setupDropdownMenu(
    editor,
    saveCustom,
    allPages,
    copyPage,
    removePage,
    onPageChange,
    isPageSwitching,
    landingPageId,
    toast
  )
  setupToolbarButtons(editor, openSignupModal)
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

export async function setupDropdownMenu(
  editor: Editor,
  saveCustom?: (pages: PageData[], onComplete?: () => void) => void,
  allPages?: PagesResponse,
  copyPage?: (pageId: string, onComplete?: () => void) => void,
  removePage?: (pageId: string, onComplete?: () => void) => void,
  onPageChange?: (pageName: string) => void,
  isPageSwitching?: React.MutableRefObject<boolean>,
  landingPageId?: string,
  toast?: ToastType
) {
  // Build menu items
  const extendedEditor = editor as ExtendedEditor
  const pagesData = extendedEditor.allPages?.data || allPages?.data || []
  const items: (PageData | { pageName: string })[] = [...pagesData]
  items.push({ pageName: 'Create new Page' })

  const homePage = pagesData.find(
    p =>
      p.pageName.toLowerCase() === 'home' ||
      p.pageName.toLowerCase() === 'index.html'
  )
  let isHomePageEmpty = false
  if (homePage && homePage.contentJson) {
    try {
      const content =
        typeof homePage.contentJson === 'string'
          ? JSON.parse(homePage.contentJson)
          : homePage.contentJson
      const components = content?.pages?.[0]?.frames?.[0]?.component?.components
      isHomePageEmpty = !Array.isArray(components) || components.length === 0
    } catch {
      isHomePageEmpty = true
    }
  }

  // console.log('========== allPages?.data =======', pagesData)
  // Initialize selected page
  if (!extendedEditor.selectedDropdownPage) {
    extendedEditor.selectedDropdownPage = items[0].pageName
  }

  // Add the dropdown button; sender is the button model
  editor.Panels.addButton('commands', {
    id: 'device-dropdown',
    className: 'device-dropdown-btn',
    attributes: {
      title: 'More Options',
      'data-group': 'device',
      style:
        'font-size:14px; padding:0 8px; cursor:pointer; min-width:100px; text-align:left; margin-left:20px !important; width: max-content;'
    },
    // Command object receives sender = button model
    command: {
      run(editor: Editor, sender: ButtonModel) {
        // Update the model label so it persists
        const sel = extendedEditor.selectedDropdownPage
        sender.set(
          'label',
          `${SVG_ICONS.homeWhite}&nbsp;&nbsp;${sel}&nbsp;&nbsp;${SVG_ICONS.dropdown}`
        )

        // Render the dropdown
        const container = editor.getContainer()
        if (!container) return

        // Remove any existing dropdown
        const old = document.querySelector('.device-dropdown-content')
        if (old) {
          old.remove()
          return
        }

        const btnEl = container.querySelector(
          '.device-dropdown-btn'
        ) as HTMLElement
        if (!btnEl) return

        const dropdown = document.createElement('div')
        dropdown.className = 'device-dropdown-content'
        dropdown.style.cssText = `
          position: fixed;
          background: white;
          border: 1px solid #ddd;
          border-radius: 4px;
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
          z-index: 999999;
          width: max-content;
        `

        // Create a spinner node instead of a string
        const spinner = document.createElement('span')
        spinner.className = 'spinner'
        spinner.style.display = 'inline-block'
        spinner.style.width = '18px'
        spinner.style.height = '18px'
        spinner.style.border = '2px solid #ccc'
        spinner.style.borderTop = '2px solid #333'
        spinner.style.borderRadius = '50%'
        spinner.style.animation = 'spin 0.7s linear infinite'

        items.forEach((item: PageData | { pageName: string }) => {
          const itemEl = document.createElement('div')
          itemEl.style.cssText = `
            padding: 8px 12px;
            cursor: pointer;
            transition: background-color 0.2s;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 8px;
          `

          // Left: Page name (or plus icon for "Create new Page")
          const leftContainer = document.createElement('div')
          leftContainer.style.display = 'flex'
          leftContainer.style.alignItems = 'center'
          if (item.pageName === 'Create new Page') {
            leftContainer.innerHTML = `<span style=\"font-size:18px; margin-right:6px; color:#6b7280;\">＋</span>`
          } else {
            // Add the home icon before the page name
            const iconSpan = document.createElement('span')
            iconSpan.innerHTML = SVG_ICONS.home
            iconSpan.style.display = 'inline-flex'
            iconSpan.style.marginRight = '6px'
            leftContainer.appendChild(iconSpan)
          }
          const pageNameEl = document.createElement('span')
          // Capitalize each word in the page name
          pageNameEl.textContent = item.pageName.replace(/\b\w/g, (c: string) =>
            c.toUpperCase()
          )
          pageNameEl.style.fontWeight = '400'
          pageNameEl.style.fontSize = '14px'
          pageNameEl.style.lineHeight = '20px'
          leftContainer.appendChild(pageNameEl)

          // Status badge (if not "Create new Page")
          if (item.pageName !== 'Create new Page') {
            const badge = document.createElement('span')
            // Check if item has status property (PageData type)
            const pageData = item as PageData
            const isPublished = pageData.publishedStatus === true
            badge.textContent = isPublished ? 'Published' : 'Unpublished'
            badge.style.cssText = `
              border: 1px solid ${isPublished ? '#165020' : '#F79698'};
              color: ${isPublished ? '#165020' : '#661300'};
              border-radius: 16px;
              padding: 2px 12px;
              margin-left: 8px;
              transition: border 0.2s;
              display: inline-block;
              vertical-align: middle;
              text-align: center;
              font-family: Inter, sans-serif;
              font-weight: 400;
              font-size: 14px;
              line-height: 16px;
              letter-spacing: 0;
            `
            leftContainer.appendChild(badge)
          }

          // Right: Edit/Delete icons (hidden by default)
          const rightContainer = document.createElement('div')
          rightContainer.style.display = 'flex'
          rightContainer.style.alignItems = 'center'
          rightContainer.style.gap = '8px'

          if (item.pageName !== 'Create new Page') {
            // Show icons if this is the active page, otherwise hide by default
            if (extendedEditor.selectedDropdownPage === item.pageName) {
              rightContainer.style.cssText = `
              display: flex;
              gap: 4px;
              margin-left: 8px;
              opacity: 1;
              pointer-events: auto;
              transition: opacity 0.2s;
            `
            } else {
              rightContainer.style.cssText = `
              display: flex;
              gap: 4px;
              margin-left: 8px;
              opacity: 0;
              pointer-events: none;
              transition: opacity 0.2s;
            `
            }
            const editIcon = document.createElement('span')
            editIcon.innerHTML = SVG_ICONS.edit.replace(
              /fill="#CAC9C9"/g,
              'fill="black"'
            )
            editIcon.style.cssText =
              'margin-left: 1px; width: 20px; height: 20px;'
            editIcon.title = 'Edit Page'
            editIcon.addEventListener('click', e => {
              e.stopPropagation()
              const originalName = pageNameEl.textContent || item.pageName

              const renameInput = document.createElement('input')
              renameInput.type = 'text'
              renameInput.value = originalName
              renameInput.style.cssText = `
                font-size: 14px;
                font-weight: 400;
                line-height: 20px;
                border: 1px solid #42474D;
                border-radius: 4px;
                padding: 2px 6px;
                margin-right: 4px;
                width: 120px;
                color: #fff;
                background-color: #1D2126;
              `
              leftContainer.replaceChild(renameInput, pageNameEl)
              renameInput.focus()
              renameInput.select()

              renameInput.addEventListener('blur', async () => {
                renameInput.disabled = true
                const newName = renameInput.value.trim()
                rightContainer.replaceWith(spinner)

                if (!newName || newName === originalName) {
                  renameInput.replaceWith(pageNameEl)
                  spinner.replaceWith(rightContainer)
                  return
                }

                if (newName && newName !== originalName) {
                  try {
                    const pageData = item as PageData
                    const result = await updatePageName(
                      pageData?.pageId,
                      newName
                    )
                    if (result?.success) {
                      pageNameEl.textContent = newName.replace(
                        /\b\w/g,
                        (c: string) => c.toUpperCase()
                      )
                      item.pageName = newName
                      extendedEditor.selectedDropdownPage = newName
                      renameInput.replaceWith(pageNameEl)
                      const btnModel = editor.Panels.getButton(
                        'commands',
                        'device-dropdown'
                      )
                      if (
                        btnModel &&
                        typeof btnModel === 'object' &&
                        typeof btnModel.set === 'function'
                      ) {
                        btnModel.set(
                          'label',
                          `${SVG_ICONS.homeWhite}&nbsp;&nbsp;${newName}&nbsp;&nbsp;${SVG_ICONS.dropdown}`
                        )
                      }
                      spinner.replaceWith(rightContainer)
                      toast?.({
                        variant: 'success',
                        description: 'Page renamed successfully',
                        duration: 2000
                      })
                    } else {
                      throw new Error(result?.error)
                    }
                  } catch (error) {
                    toast?.({
                      variant: 'destructive',
                      description:
                        error instanceof Error
                          ? error.message
                          : 'Failed to rename page',
                      duration: 3000
                    })
                    renameInput.replaceWith(pageNameEl)
                    spinner.replaceWith(rightContainer)
                  }
                } else {
                  renameInput.replaceWith(pageNameEl)
                  spinner.replaceWith(rightContainer)
                }
              })

              renameInput.addEventListener('keydown', ev => {
                if (ev.key === 'Enter') {
                  e.preventDefault()
                  e.stopPropagation()
                  renameInput.blur()
                } else if (ev.key === 'Escape') {
                  renameInput.blur()
                }
              })
              renameInput.addEventListener('click', e => {
                e.preventDefault()
                e.stopPropagation()
                renameInput.focus()
              })
            })

            // Copy icon
            const copyIcon = document.createElement('span')
            copyIcon.innerHTML = SVG_ICONS.copy.replace(
              /fill="#CAC9C9"/g,
              'fill="black"'
            )
            copyIcon.style.cssText =
              'margin-left: 1px; width: 20px; height: 20px;'
            copyIcon.title = 'Copy Page'
            copyIcon.addEventListener('click', e => {
              e.stopPropagation()
              const pageData = item as PageData
              rightContainer.replaceWith(spinner)
              if (typeof copyPage === 'function') {
                copyPage(pageData?.pageId, () => {
                  spinner.replaceWith(rightContainer)
                  dropdown.remove()
                })
              } else {
                spinner.replaceWith(rightContainer)
                dropdown.remove()
              }
            })

            const deleteIcon = document.createElement('span')
            deleteIcon.innerHTML = SVG_ICONS.delete.replace(
              /fill="#CAC9C9"/g,
              'fill="red"'
            )
            deleteIcon.style.cssText =
              'margin-left: 1px; width: 20px; height: 20px;'
            deleteIcon.title = 'Delete Page'
            deleteIcon.addEventListener('click', async e => {
              e.stopPropagation()
              const pageData = item as PageData
              rightContainer.replaceWith(spinner)
              if (typeof removePage === 'function') {
                removePage(pageData?.pageId, () => {
                  spinner.replaceWith(rightContainer)
                  dropdown.remove()
                })
              } else {
                spinner.replaceWith(rightContainer)
                dropdown.remove()
              }
            })

            rightContainer.appendChild(editIcon)
            rightContainer.appendChild(copyIcon)
            rightContainer.appendChild(deleteIcon)
          }

          // Show icons on hover
          itemEl.addEventListener('mouseenter', () => {
            itemEl.style.backgroundColor = '#E3E5E8'
            if (item.pageName !== 'Create new Page') {
              rightContainer.style.opacity = '1'
              rightContainer.style.pointerEvents = 'auto'
            }
          })
          itemEl.addEventListener('mouseleave', () => {
            itemEl.style.backgroundColor =
              extendedEditor.selectedDropdownPage === item.pageName
                ? '#E3E5E8'
                : 'white'
            // Only hide icons if not the active page
            if (
              extendedEditor.selectedDropdownPage !== item.pageName &&
              item.pageName !== 'Create new Page'
            ) {
              rightContainer.style.opacity = '0'
              rightContainer.style.pointerEvents = 'none'
            }
          })

          itemEl.appendChild(leftContainer)
          itemEl.appendChild(rightContainer)

          if (extendedEditor.selectedDropdownPage === item.pageName) {
            itemEl.style.backgroundColor = '#E3E5E8'
          }

          itemEl.addEventListener('click', async e => {
            if (item.pageName === 'Create new Page' && isHomePageEmpty) {
              e.preventDefault()
              e.stopPropagation()
              toast?.({
                variant: 'destructive',
                description: 'Cannot create a custom page: Home page is empty.',
                duration: 3000
              })
              return
            }
            if (item.pageName === 'Create new Page') {
              e.preventDefault()
              e.stopPropagation()
              const creatingPageContainer = document.createElement('div')
              creatingPageContainer.style.display = 'flex'
              creatingPageContainer.style.alignItems = 'center'
              creatingPageContainer.appendChild(spinner)
              const textEl = document.createElement('span')
              textEl.textContent = 'Creating a custom page'
              textEl.style.cssText = `
                margin-left: 8px;
                font-weight: 400;
                font-size: 14px;
                line-height: 20px
              `
              // Capitalize each word in the page name
              creatingPageContainer.appendChild(textEl)
              leftContainer.replaceWith(creatingPageContainer)
              if (typeof saveCustom === 'function') {
                saveCustom(pagesData, () => {
                  creatingPageContainer.replaceWith(leftContainer)
                  dropdown.remove()
                })
              } else {
                creatingPageContainer.replaceWith(leftContainer)
              }
            } else {
              if (isPageSwitching && isPageSwitching.current) return
              if (isPageSwitching) isPageSwitching.current = true
              extendedEditor.selectedDropdownPage = item.pageName
              // Update the button model so the new label sticks
              const btnModel = editor.Panels.getButton(
                'commands',
                'device-dropdown'
              )
              if (
                btnModel &&
                typeof btnModel === 'object' &&
                typeof btnModel.set === 'function'
              ) {
                btnModel.set(
                  'label',
                  `${SVG_ICONS.homeWhite}&nbsp;&nbsp;${item.pageName}&nbsp;&nbsp;${SVG_ICONS.dropdown}`
                )
              }
              dropdown.remove()
              if (onPageChange) {
                onPageChange(item.pageName)
              }
              const pageData = item as PageData
              const success = await loadEditorContent(editor, pageData.pageId)
              if (success) {
                updateEditorPageId(editor, pageData.pageId)
              }
              setTimeout(() => {
                if (isPageSwitching) {
                  isPageSwitching.current = false
                }
              }, 500)
            }
          })
          dropdown.appendChild(itemEl)
        })

        // Position the dropdown
        const rect = btnEl.getBoundingClientRect()
        dropdown.style.top = `${rect.bottom + 5}px`
        dropdown.style.left = `${rect.left}px`

        // Close when clicking outside
        const close = (e: MouseEvent) => {
          if (!dropdown.contains(e.target as Node)) {
            dropdown.remove()
            document.removeEventListener('click', close)
          }
        }
        document.body.appendChild(dropdown)
        requestAnimationFrame(() => document.addEventListener('click', close))
      }
    },
    // Initial label
    label: `${SVG_ICONS.homeWhite}&nbsp;&nbsp;${extendedEditor.selectedDropdownPage}&nbsp;&nbsp;${SVG_ICONS.dropdown}`
  })
}

/**
 * Set up toolbar buttons (preview, fullscreen, import, export, clear)
 */
function setupToolbarButtons(editor: Editor, openSignupModal?: () => void) {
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

  // editor.Panels.addButton('options', {
  //   id: 'export-code',
  //   command: 'export-template',
  //   label: SVG_ICONS.code,
  //   attributes: { title: 'Export Code' }
  // })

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
      // console.log('Publishing website...')
      if (typeof openSignupModal === 'function') {
        openSignupModal()
      } else if (typeof onPublish === 'function') {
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
export function ensureResponsiveStructure(editor: Editor) {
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
