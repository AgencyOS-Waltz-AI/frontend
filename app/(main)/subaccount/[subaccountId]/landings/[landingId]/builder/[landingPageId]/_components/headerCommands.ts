import type { Editor } from 'grapesjs'
import { PANEL_ID, VIEWS_CONTAINER } from './headerConstants'
import { createSavePanel } from './SavePanel'

export const registerSaveCommand = (editor: Editor) => {
  editor.Commands.add('save-command', {
    run: (editor: Editor): void => {
      const savePanel = editor.Panels.getPanel(PANEL_ID)
       
      if (savePanel) {
        editor.Panels.removePanel(PANEL_ID)
        editor.Panels.getPanel(VIEWS_CONTAINER).set('visible', true)
      } else {
        editor.Panels.getPanel(VIEWS_CONTAINER).set('visible', false)
        
        const aiPanel = createSavePanel()

        editor.Panels.addPanel({
          id: PANEL_ID,
          visible: true,
          buttons: [],
          position: 'right-top',
          content: aiPanel,
          attributes: {
            class: 'gjs-pn-views-container'
          }
        })
      }
    }
  })
}