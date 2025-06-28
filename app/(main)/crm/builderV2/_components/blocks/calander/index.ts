import type { Editor } from 'grapesjs'
import { CalendarComponent } from './component'
import { CalendarBlock } from './block'
import { CalendarStyles } from './styles'

export class CalendarButtonPlugin {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
    this.init()
  }

  private init() {
    this.registerComponent()
    this.registerBlock()
    this.addStyles()
  }

  private registerComponent() {
    const component = new CalendarComponent(this.editor)
    component.register()
  }

  private registerBlock() {
    const block = new CalendarBlock(this.editor)
    block.register()
  }

  private addStyles() {
    const styles = new CalendarStyles(this.editor)
    styles.addStyles()
  }
}
