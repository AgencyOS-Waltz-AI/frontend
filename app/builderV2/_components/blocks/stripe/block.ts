import type { Editor } from 'grapesjs'

function getWindowGlobals() {
  return window as Window & {
    gjsIsPro?: boolean
    gjsOpenProModal?: () => void
  }
}

export class StripeBlock {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
  }

  register() {
    const categories = this.editor.BlockManager.getCategories()
    if (!categories.where({ id: 'Payment Collection' }).length) {
      this.editor.BlockManager.getCategories().add({
        id: 'Payment Collection',
        label: 'Payment Collection',
        order: 14
      })
    }

    const { gjsIsPro } = getWindowGlobals()

    this.editor.BlockManager.add('stripe-button', {
      label: `
        <div class="template-block">
          <div class="template-label">Stripe Button</div>
        </div>
      `,
      category: 'Payment Collection',
      content: '', // No content by default
      attributes: {
        class: 'fa fa-credit-card',
        style: 'font-size: 30px;'
      },
      select: false,
      activate: false,

      onClick: () => {
        const { gjsIsPro, gjsOpenProModal } = getWindowGlobals()
        if (!gjsIsPro) {
          gjsOpenProModal?.()
        } else {
          this.editor.addComponents({ type: 'stripe-button' })
        }
      }
    })
  }
}
