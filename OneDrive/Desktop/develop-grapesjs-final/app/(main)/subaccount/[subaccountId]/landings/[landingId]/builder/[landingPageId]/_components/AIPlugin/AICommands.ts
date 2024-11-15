import type { Editor } from 'grapesjs'
import { PANEL_ID, AI_BUTTON_ID, VIEWS_CONTAINER } from './AIConstants'
import { createAIPanel } from './AIPanel'

export const registerAICommand = (
  createEnhancedContent: () => Promise<void>,
  switchToAiContent: () => Promise<void>
) => {
  return {
    run: function (editor: Editor) {
      const button = editor.Panels.getButton('views', AI_BUTTON_ID)
      button?.set('active', true)

      const viewsContainer = editor
        .getContainer()
        ?.querySelector('.gjs-pn-views-container')
      if (!viewsContainer) return

      const existingPanel = viewsContainer.querySelector(`#${PANEL_ID}`)
      if (existingPanel) {
        ;(existingPanel as HTMLElement).style.display = 'block'
        return
      }

      const aiPanel = createAIPanel(createEnhancedContent, switchToAiContent)
      aiPanel.id = PANEL_ID
      viewsContainer.appendChild(aiPanel)
    },
    stop: function (editor: Editor) {
      const panel = editor.Panels.getPanel(VIEWS_CONTAINER)
      if (panel) {
        panel.set('visible', true)
      }

      const viewsContainer = editor
        .getContainer()
        ?.querySelector('.gjs-pn-views-container')
      const aiPanel = viewsContainer?.querySelector(`#${PANEL_ID}`)
      if (aiPanel) {
        ;(aiPanel as HTMLElement).style.display = 'none'
      }
    }
  }
}
