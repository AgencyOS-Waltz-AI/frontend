import type { Editor } from 'grapesjs'
import { PANEL_ID, AI_BUTTON_ID, VIEWS_CONTAINER } from './AIConstants'
import { createAIPanel } from './AIPanel'

export const registerAICommand =(createEnhancedContent: () => Promise<void>,switchToAiContent: () => Promise<void>) =>  {
  
  return {
    run: function (editor: Editor)  {
      const savePanel = editor.Panels.getPanel(PANEL_ID)
      const button = editor.Panels.getButton('views', AI_BUTTON_ID)
       
      if (!savePanel) {
        button.set('active', true)
        
        const aiPanel = createAIPanel(createEnhancedContent,switchToAiContent)

        editor.Panels.addPanel({
          id: PANEL_ID,
          visible: true,
          position: 'right-top',
          content: aiPanel,
          attributes: {
            class: 'gjs-pn-views-container'
          }
        })
      }
    },
    stop: function (editor: Editor) {
      editor.Panels.getPanel(VIEWS_CONTAINER).set('visible', true)
      editor.Panels.removePanel(PANEL_ID)

    }
}}