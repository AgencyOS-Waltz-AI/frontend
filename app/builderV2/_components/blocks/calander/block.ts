import type { Editor } from 'grapesjs'

export class CalendarBlock {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
  }

  register() {
    // Category
    const categories = this.editor.BlockManager.getCategories()
    if (!categories.where({ id: 'Calander' }).length) {
      this.editor.BlockManager.getCategories().add({
        id: 'Calander',
        label: 'Calander',
        order: 15
      })
    }

    // Block
    this.editor.BlockManager.add('calendar-button', {
      label: `
        <div class="template-block">
          <div class="template-label">Calendar Button</div>
        </div>
      `,
      category: 'Calander',
      content: { type: 'calendar-button' },
      attributes: {
        class: 'fa fa-calendar',
        style: 'font-size: 30px;'
      }
    })
  }
}
