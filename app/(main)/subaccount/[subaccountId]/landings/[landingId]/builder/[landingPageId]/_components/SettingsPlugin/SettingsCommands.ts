import { Editor, Panel } from 'grapesjs'
import { SETTINGS_BUTTON_ID, SETTINGS_PANEL_ID } from './SettingsConstants'
import { createSettingsPanel } from './SettingsPanel'

export const registerSettingsCommand = (
  onSelectionChange: (values: string[]) => void,
  fetchTags: () => Promise<{ value: string; label: string }[]>
) => {
  return {
    run: async function (editor: Editor): Promise<void> {
      const panel: Panel | null = editor.Panels.getPanel(SETTINGS_PANEL_ID)
      const button: Panel = editor.Panels.getButton('views', SETTINGS_BUTTON_ID)

      if (!panel) {
        button.set('active', true)

        const loadingContainer: HTMLDivElement = document.createElement('div')
        loadingContainer.id = SETTINGS_PANEL_ID
        loadingContainer.className = 'gjs-block-category gjs-open'
        loadingContainer.innerHTML =
          '<div class="settings-loading">Loading tags...</div>'

        const viewsContainer: Element | null | undefined = editor
          .getContainer()
          ?.querySelector('.gjs-pn-views-container')

        if (viewsContainer) {
          viewsContainer.appendChild(loadingContainer)
        }

        try {
          const tagOptions = await fetchTags()

          loadingContainer.remove()

          const settingsPanel: HTMLDivElement = createSettingsPanel(
            onSelectionChange,
            tagOptions
          )

          const panelContainer: HTMLDivElement = document.createElement('div')
          panelContainer.id = SETTINGS_PANEL_ID
          panelContainer.className = 'gjs-block-category gjs-open'
          panelContainer.appendChild(settingsPanel)

          if (viewsContainer) {
            viewsContainer.appendChild(panelContainer)
          }
        } catch (error) {
          console.error('Failed to fetch tags:', error)

          if (loadingContainer) {
            loadingContainer.innerHTML =
              '<div class="settings-error">Failed to load tags. Please try again.</div>'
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
        ;(panel as HTMLElement).remove()
      }
    }
  }
}
