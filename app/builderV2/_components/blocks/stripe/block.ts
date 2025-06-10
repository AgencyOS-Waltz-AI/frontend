import type { Editor } from 'grapesjs';

export class StripeBlock {
  private editor: Editor;

  constructor(editor: Editor) {
    this.editor = editor;
  }

  register() {
    // Create the Payment Collection category if it doesn't exist
    const categories = this.editor.BlockManager.getCategories();
    if (!categories.where({ id: 'Payment Collection' }).length) {
      this.editor.BlockManager.getCategories().add({
        id: 'Payment Collection',
        label: 'Payment Collection',
        order: 14
      });
    }
    
    // Add the block
    this.editor.BlockManager.add('stripe-button', {
      label: `
        <div class="template-block">
          <div class="template-label">Stripe Button</div>
        </div>
      `,
      category: 'Payment Collection',
      content: { type: 'stripe-button' },
      attributes: {
        class: 'fa fa-credit-card'
      }
    });
  }
} 