import { Editor } from 'grapesjs'
import { registerFormComponent } from './components/form'
import { registerStepComponent } from './components/step'
import { registerFieldComponents } from './components/field'
import { registerAddStepCommand } from './commands/add-step'
import { registerRemoveStepCommand } from './commands/remove-step'
import { addFormPanel } from './panels'
import { createDefaultForm } from './templates'
import { formStyles } from './styles'
import { FormStateManager } from './utils/state-manager'
import { initializeFormNavigation, updateFormButtons } from './utils/form-handlers'

interface TagObject {
  value: string
  label: string
}

export class customFormPlugin {
  private editor: Editor
  private stateManager: FormStateManager
  private fetchTagsCallback: () => Promise<TagObject[]>

  constructor(editor: Editor, fetchTagsCallback: () => Promise<TagObject[]>) {
    this.editor = editor
    this.stateManager = new FormStateManager(editor)
    this.fetchTagsCallback = fetchTagsCallback
    this.init()
  }

  private init() {
    this.addStyles()
    registerFormComponent(
      this.editor,
      this.stateManager,
      this.fetchTagsCallback
    )
    registerStepComponent(this.editor)
    registerFieldComponents(this.editor)
    registerAddStepCommand(this.editor)
    registerRemoveStepCommand(this.editor, this.stateManager)
    addFormPanel(this.editor)
    initializeFormNavigation(this.editor)
    updateFormButtons(this.editor)
    this.registerBlockTemplate()
    this.editor.Commands.add('component:edit', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected()
        if (
          component &&
          (component.get('type') === 'form-label' ||
            component.get('type') === 'form-heading')
        ) {
          editor.runCommand('open-text-editor', { target: component })
        }
      }
    })
  }

  // private registerBlockTemplate() {
  //   const blockManager = this.editor.BlockManager

  //   blockManager.add('custom-form', {
  //     label: `
  //       <div class="template-block" style="text-align: center; padding: 10px;">
  //         <i class="fa fa-wpforms" style="font-size: 70px; margin-bottom: 30px;"></i>
  //         <div class="template-label">Multi Form</div>
  //       </div>
  //     `,
  //     category: 'Forms',
  //     content: {
  //       ...createDefaultForm()
  //     }
  //     // attributes: {
  //     //   class: 'fa fa-wpforms fa-4x'
  //     // }
  //   })
  // }
   private registerBlockTemplate() {
    const blockManager = this.editor.BlockManager
    
    // Check if we're in the CRM email campaign builder
    const isEmailCampaignBuilder = typeof window !== 'undefined' && 
      window.location.pathname.includes('/crm/builder')
    
    // Only register the multi-form block if we're NOT in the email campaign builder
    if (!isEmailCampaignBuilder) {
      blockManager.add('custom-form', {
        label: `
          <div class="template-block" style="text-align: center; padding: 10px; pointer-events: none;">
            <i class="fa fa-wpforms" style="font-size: 70px; margin-bottom: 30px;"></i>
            <div class="template-label">Multi Form</div>
          </div>
        `,
        category: 'Forms',
        content: {
          ...createDefaultForm()
        }
        // attributes: {
        //   class: 'fa fa-wpforms fa-4x'
        // }
      })
    }
  }

  private addStyles() {
    const styles = formStyles

    const styleEl = document.createElement('style')
    styleEl.innerHTML = styles
    document.head.appendChild(styleEl)

    // Track when styles were last added to avoid redundant operations
    let lastStyleUpdate = 0

    const ensureStylesExist = () => {
      // Limit style updates to once per second
      const now = Date.now();
      if (now - lastStyleUpdate < 1000) return;
      
      const cssString = this.editor.getCss() || ''
      if (!cssString.includes('custom-form-container')) {
        // Use UndoManager.skip to prevent recording this in the undo history
        this.editor.UndoManager.skip(() => {
          this.editor.setStyle(cssString + '\n' + styles)
        });
        lastStyleUpdate = now;
      }
    }

    this.editor.on('load', () => {
      const frameHead = this.editor.Canvas.getDocument().head
      const frameStyle = document.createElement('style')
      frameStyle.innerHTML = styles
      frameHead.appendChild(frameStyle)

      ensureStylesExist()
    })

    // Reduce the number of event listeners
    this.editor.on('storage:start', ensureStylesExist)
    this.editor.on('storage:load', ensureStylesExist)
    this.editor.on('page:select', ensureStylesExist)
    
    // Handle components:loaded separately with a delay
    this.editor.on('components:loaded', () => {
      setTimeout(ensureStylesExist, 300);
    })
  }
}

export default (
  editor: Editor,
  fetchTagsCallback: () => Promise<TagObject[]>
) => {
  new customFormPlugin(editor, fetchTagsCallback)
}