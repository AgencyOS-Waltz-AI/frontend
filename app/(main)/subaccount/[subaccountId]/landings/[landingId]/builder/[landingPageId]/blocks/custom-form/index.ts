import { Editor } from 'grapesjs'
import { registerFormComponent } from './components/form'
import { registerStepComponent } from './components/step'
import { registerFieldComponents } from './components/field'
import { registerAddStepCommand } from './commands/add-step'
import { registerRemoveStepCommand } from './commands/remove-step'
import { addFormPanel } from './panels/form-panel'
import { createDefaultForm } from './templates/default-form'
import { formStyles } from './styles/form-style'
import { FormStateManager } from './utils/state-manager'
import {
  initializeFormNavigation,
  updateFormButtons
} from './utils/form-handlers'

interface TagObject {
  value: string
  label: string
}

export class CustomFormPlugin {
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

  private registerBlockTemplate() {
    const blockManager = this.editor.BlockManager

    blockManager.add('custom-form', {
      label: `
        <div class="template-block" style="text-align: center; padding: 10px;">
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

  private addStyles() {
    const styles = formStyles

    const styleEl = document.createElement('style')
    styleEl.innerHTML = styles
    document.head.appendChild(styleEl)

    let stylesAdded = false

    const ensureStylesExist = () => {
      if (stylesAdded) return

      const cssString = this.editor.getCss() || ''
      if (!cssString.includes('custom-form-container')) {
        stylesAdded = true
        this.editor.setStyle(cssString + '\n' + styles)
        setTimeout(() => {
          stylesAdded = false
        }, 100)
      }
    }

    this.editor.on('load', () => {
      const frameHead = this.editor.Canvas.getDocument().head
      const frameStyle = document.createElement('style')
      frameStyle.innerHTML = styles
      frameHead.appendChild(frameStyle)

      ensureStylesExist()
    })

    this.editor.on('storage:start', ensureStylesExist)
    this.editor.on('storage:load', ensureStylesExist)
    this.editor.on('components:loaded', ensureStylesExist)
    this.editor.on('component:update', ensureStylesExist)
    this.editor.on('page:select', ensureStylesExist)
  }
}

export default (
  editor: Editor,
  fetchTagsCallback: () => Promise<TagObject[]>
) => {
  new CustomFormPlugin(editor, fetchTagsCallback)
}
