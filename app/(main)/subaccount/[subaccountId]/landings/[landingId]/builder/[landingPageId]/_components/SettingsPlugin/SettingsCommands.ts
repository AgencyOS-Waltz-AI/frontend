import { Editor, Panel } from 'grapesjs'
import { SETTINGS_BUTTON_ID, SETTINGS_PANEL_ID } from './SettingsConstants'
import { createSettingsPanel } from './SettingsPanel'

export const registerSettingsCommand = (
  onSelectionChange: (values: string[]) => void,
  fetchTags: () => Promise<{ value: string; label: string }[]>
) => {
  let settingsPanel:
    | (HTMLDivElement & {
        updateOptions?: (newOptions: { value: string; label: string }[]) => void
      })
    | null = null

  return {
    run: async function (editor: Editor): Promise<void> {
      const panel: Panel | null = editor.Panels.getPanel(SETTINGS_PANEL_ID)
      const button: Panel = editor.Panels.getButton('views', SETTINGS_BUTTON_ID)
      
      if (!panel) {
        button.set('active', true)

        const viewsContainer: Element | null | undefined = editor
          .getContainer()
          ?.querySelector('.gjs-pn-views-container')

        if (viewsContainer) {
          settingsPanel = createSettingsPanel(
            onSelectionChange,
            []
          ) as HTMLDivElement & {
            updateOptions?: (
              newOptions: { value: string; label: string }[]
            ) => void
          }

          const panelContainer: HTMLDivElement = document.createElement('div')
          panelContainer.id = SETTINGS_PANEL_ID
          panelContainer.className = 'gjs-block-category gjs-open'
          panelContainer.appendChild(settingsPanel)
          viewsContainer.appendChild(panelContainer)
          try {
            const tagOptions = await fetchTags()
            // console.log('Fetched tags:', tagOptions)
            if (settingsPanel?.updateOptions && tagOptions.length > 0) {
              // console.log('Updating panel with tags:', tagOptions)
              requestAnimationFrame(() => {
                settingsPanel?.updateOptions?.(tagOptions)
              })
            }
          } catch (error) {
            console.error('Failed to fetch tags:', error)
          }
        }
      }
    },
    stop: function (editor: Editor): void {
      const btn: Panel = editor.Panels.getButton('views', SETTINGS_BUTTON_ID)
      btn?.set('active', false)

      const panel: Element | null | undefined = editor
        .getContainer()
        ?.querySelector(`#${SETTINGS_PANEL_ID}`)

      if (panel) {
        settingsPanel = null
        ;(panel as HTMLElement).remove()
      }
    }
  }
}
