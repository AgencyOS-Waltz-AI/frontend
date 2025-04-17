import { Editor } from 'grapesjs'
// import { whoopgoTemplates } from './templates' // WhoopGo templates have been moved to the main Templates category and are now imported directly in the main templates/index.ts file
import { getTemplatesWithSearch } from '../../templates'

// import { whoopgoStyles } from './style' // WhoopGo specific styles are no longer used but kept for reference in style.ts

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

  private async registerTemplates() {
    const blockManager = this.editor.BlockManager
    const availableTemplates = await getTemplatesWithSearch()


    // whoopgoTemplates.forEach(template => {
    //   blockManager.add(template.id, {
    //     label: `
    //       <div class="template-block">
    //         <div class="template-label">${template.label}</div>
          
    //       </div>
    //     `,
    //     category: template.category,
    //     content: template.content,
    //     attributes: template.attributes
    //   })
    // })

    // Now only registers the main templates that include the former WhoopGo templates
    availableTemplates.forEach(template => {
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
