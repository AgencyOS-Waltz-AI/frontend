import { Editor, Panel } from 'grapesjs'
import { AI_BUTTON_ID, PANEL_ID } from './AIConstants'
import { createAIPanel } from './AIPanel'

export const registerAICommand = (
  createEnhancedContent: (prompt: string) => Promise<void>
) => {
  return {
    run: function (editor: Editor): void {
      const savePanel: Panel | null = editor.Panels.getPanel(PANEL_ID)
      const button: Panel = editor.Panels.getButton('views', AI_BUTTON_ID)

      if (!savePanel) {
        button.set('active', true)
        const aiPanel: HTMLDivElement = createAIPanel(createEnhancedContent)

        // Create and append the panel container first
        const panelContainer: HTMLDivElement = document.createElement('div')
        panelContainer.id = PANEL_ID
        panelContainer.className = 'gjs-block-category gjs-open'
        panelContainer.appendChild(aiPanel)

        // Add it to the views container
        const viewsContainer: Element | null | undefined = editor
          .getContainer()
          ?.querySelector('.gjs-pn-views-container')

        if (viewsContainer) {
          viewsContainer.appendChild(panelContainer)
        }
      }
    },
    stop: function (editor: Editor): void {
      const btn: Panel = editor.Panels.getButton('views', AI_BUTTON_ID)

      btn?.set('active', false)
      const aiPanel: Element | null | undefined = editor
        .getContainer()
        ?.querySelector(`#${PANEL_ID}`)

      if (aiPanel) {
        ;(aiPanel as HTMLElement).remove()
      }
    }
  }
}
