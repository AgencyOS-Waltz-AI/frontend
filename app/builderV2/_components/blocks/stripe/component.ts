import type { Editor } from 'grapesjs';
import type { StripeButtonPlugin } from './index';
import { getStripeTraits } from './traits';
import { StripeProduct } from './types';

export class StripeComponent {
  private editor: Editor;
  private pluginInstance: StripeButtonPlugin;

  constructor(editor: Editor, pluginInstance: StripeButtonPlugin) {
    this.editor = editor;
    this.pluginInstance = pluginInstance;
  }

  register() {
    // Define the button styles
    const buttonStyles = {
      'background-color': '#4361EE',
      'color': 'white',
      'border': 'none',
      'border-radius': '28px',
      'padding': '12px 24px',
    //   'min-width': '200px',
      'font-size': '14px',
      'font-weight': '500',
      'text-align': 'center',
      'cursor': 'pointer',
      'transition': 'background-color 0.3s ease',
    };

    // Get traits
    const stripeTraits = getStripeTraits();
    
    // Store a reference to the plugin instance
    const pluginInstance = this.pluginInstance;
    
    this.editor.DomComponents.addType('stripe-button', {
      isComponent: el => el.classList && el.classList.contains('stripe-button'),
      model: {
        defaults: {
          tagName: 'button',
          draggable: true,
          droppable: true,  // Allow text components to be dropped inside
          content: '<span data-gjs-type="text">Pay with Stripe</span>', // Use a text component for content
          attributes: {
            class: 'stripe-button',
            'data-gjs-type': 'stripe-button',
            'data-is-section': 'true',
            'data-section-name': 'Stripe Button',
            'data-section-description': 'A payment button powered by Stripe',
            'data-section-type': 'payment',
            'data-block-id': 'stripe-button'
          },
          style: buttonStyles,
          traits: [
            ...stripeTraits,
            {
              type: 'save-stripe-keys',
              name: 'save_stripe_keys'
            }
          ],
          private: true, // Optional: Aligns with custom button plugin
        },
        init() {
          // Store product info in the component
          this.set('productInfo', null);
          
          // Initialize with a text component if not already present
          this.initTextComponent();
        },
        
        initTextComponent() {
          // Check if there's already a text component inside
          const components = this.components();
          if (components.length === 0) {
            // Add a text component if none exists
            const textComp = this.append('<span data-gjs-type="text">Pay with Stripe</span>')[0];
            if (textComp) {
              // Make sure the text is editable
              textComp.set('editable', true);
            }
          }
        },
        
        // Get the current button text
        getButtonText() {
          const textComp = this.components().filter(comp => comp.is('text'))[0];
          return textComp ? textComp.get('content') : 'Pay with Stripe';
        },
        
        // Set the button text
        setButtonText(text: string) {
          const textComp = this.components().filter(comp => comp.is('text'))[0];
          if (textComp) {
            textComp.set('content', text);
          } else {
            // If no text component, create one
            this.append(`<span data-gjs-type="text">${text}</span>`);
          }
        },
        
        toJSON(opts = {}) {
          // Use the appropriate Model base method instead of direct Backbone reference
          const obj = super.toJSON ? super.toJSON(opts) : { ...this.attributes };
          
          // Ensure style is explicitly included
          if (!obj.style) obj.style = this.get('style');
          
          return obj;
        }
      },
      view: {
        init() {
          this.listenTo(this.model, 'change:productInfo', this.updateView);
          // Removed manual style application below

          // // Apply the styles directly to ensure they're applied
          // const styles = this.model.get('style');
          // if (styles) {
          //   Object.keys(styles).forEach(prop => {
          //       // eslint-disable-next-line @typescript-eslint/no-explicit-any
          //     (this.el.style as any)[prop] = styles[prop];
          //   });
          // }
        },
        
        onRender() {
          // Removed manual style application below

          // // Apply styles to ensure they appear
          // const styles = this.model.get('style');
          // if (styles) {
          //   Object.keys(styles).forEach(prop => {
          //       // eslint-disable-next-line @typescript-eslint/no-explicit-any
          //     (this.el.style as any)[prop] = styles[prop];
          //   });
          // }
          
          this.updateView();
        },
        
        updateView() {
          // Get the product info from the model
          const productInfo = this.model.get('productInfo');
          
          // If we have product info with a payment link, make the button clickable in the editor
          if (productInfo && productInfo.paymentLink) {
            this.el.style.cursor = 'pointer';
            this.el.title = 'Click to open payment page';
          }
        },
        
        events: {
          click: 'handleClick'
        },
        
        handleClick(e: Event) {
          // Get the product info
          const productInfo = this.model.get('productInfo') as StripeProduct | null;
          
          // Use the plugin instance from closure instead of this.pluginInstance
          const isPreview = pluginInstance.previewMode;
          // console.log('Is Preview Mode:', isPreview);
          
          // Only handle payment link in preview mode
          if (productInfo && productInfo.paymentLink && isPreview) {
            e.preventDefault();
            window.open(productInfo.paymentLink, '_blank');
            // return;
          }
          
          // In editor mode (not preview), let the default behavior handle editing
        }
      }
    });
  }
} 