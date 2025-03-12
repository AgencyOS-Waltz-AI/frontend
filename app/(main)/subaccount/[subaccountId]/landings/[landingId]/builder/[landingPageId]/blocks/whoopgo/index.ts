import { Editor } from 'grapesjs'
import { whoopgoTemplates } from './templates'
import { templates } from '../../templates'

// import { whoopgoStyles } from './style'

export class WhoopGoBlockManager {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
    this.init()
  }

  private init() {
    // const styleManager = this.editor.StyleManager
    // styleManager.addBuiltIn('whoopgo-styles', {
    //   styleSheet: whoopgoStyles
    // })

    // Register templates
    this.registerTemplates()
  }

  private registerTemplates() {
    const blockManager = this.editor.BlockManager

    whoopgoTemplates.forEach(template => {
      blockManager.add(template.id, {
        label: `
          <div class="template-block">
            <div class="template-label">${template.label}</div>
          
          </div>
        `,
        category: template.category,
        content: template.content,
        attributes: template.attributes
      })
    })

    templates.forEach(template => {
      blockManager.add(template.id, {
        label: `
          <div class="template-block">
            <div class="template-label">${template.label}</div>
          </div>
        `,
        category: template.category,
        content: template.content,
        attributes: template.attributes
      })
    })
  }
}
