import type { Editor } from 'grapesjs';
import { updateStripeKeys, getStripeKeys, fetchStripeProduct } from '@/lib/queries';
import { createClient } from '@/utils/supabase/client';

interface StripeKeys {
  test_publish_key?: string;
  test_private_key?: string;
  live_publish_key?: string;
  live_private_key?: string;
}

export class StripeButtonPlugin {
  private editor: Editor;

  constructor(editor: Editor) {
    this.editor = editor;
    this.init();
  }

  private init() {
    // Set up custom traits
    this.setupCustomTraits();
    
    // Register the component
    this.registerComponent();
    
    // Register the block
    this.registerBlock();
    
    // Add custom CSS
    this.addStyles();
  }

  private setupCustomTraits() {
    // Set up custom section header trait
    this.editor.TraitManager.addType('section-header', {
      createInput({ trait }) {
        const el = document.createElement('div');
        el.className = 'section-header';
        el.innerHTML = `
          <div class="stripe-header">
            <div class="header-text">${trait.get('label')}</div>
            <div class="info-icon">i</div>
          </div>
        `;
        
        // Add inline styling to fix the info icon appearance
        const style = document.createElement('style');
        style.textContent = `
          .section-header {
            margin: 15px 0;
            width: 100%;
          }
          
          .stripe-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background-color: #2A2A33;
            border-radius: 8px;
            padding: 15px;
            width: 100%;
          }
          
          .header-text {
            font-size: 16px;
            font-weight: 500;
            color: #ffffff;
          }
          
          .info-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 24px;
            height: 24px;
            border-radius: 50%;
            border: 1px solid rgba(255, 255, 255, 0.3);
            color: rgba(255, 255, 255, 0.8);
            font-style: italic;
            font-weight: normal;
            font-size: 12px;
            background: transparent;
            cursor: pointer;
          }
        `;
        
        el.appendChild(style);
        return el;
      },
      noLabel: true,
      onUpdate() { return ''; }
    });
    
    // Add a save button trait type
    this.editor.TraitManager.addType('save-stripe-keys', {
      createInput() {
        const el = document.createElement('div');
        el.className = 'save-keys-container';
        
        const saveBtn = document.createElement('button');
        saveBtn.textContent = 'Save Keys';
        saveBtn.className = 'save-keys-button';
        el.appendChild(saveBtn);
        
        // Add CSS style for the save button
        const style = document.createElement('style');
        style.textContent = `
          .save-keys-container {
            width: 100%;
            margin: 20px 0 10px;
            text-align: center;
          }
          
          .save-keys-button {
            background-color: #4361EE;
            color: white;
            border: none;
            border-radius: 6px;
            padding: 10px 20px;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: background-color 0.3s;
            width: 100%;
          }
          
          .save-keys-button:hover {
            background-color: #3651D8;
          }
          
          .save-keys-button:disabled {
            background-color: #6c7ae0;
            cursor: not-allowed;
          }
        `;
        
        el.appendChild(style);
        
        // Load keys when component is initialized
        setTimeout(async () => {
          try {
            const component = this.model.target;
            if (!component) return;
            
            const supabase = createClient();
            const { data, error } = await supabase.auth.getUser();
            
            if (error || !data || !data.user || !data.user.email) return;
            
            const result = await getStripeKeys(data.user.email);
            
            if (result.success && result.data) {
              const keys = result.data as StripeKeys;
              
              if (keys.test_publish_key) {
                component.getTrait('test_publishable_key')?.set('value', keys.test_publish_key);
              }
              if (keys.test_private_key) {
                component.getTrait('test_secret_key')?.set('value', keys.test_private_key);
              }
              if (keys.live_publish_key) {
                component.getTrait('live_publishable_key')?.set('value', keys.live_publish_key);
              }
              if (keys.live_private_key) {
                component.getTrait('live_private_key')?.set('value', keys.live_private_key);
              }
            }
          } catch (err) {
            console.error('Error loading keys:', err);
          }
        }, 500);
        
        saveBtn.addEventListener('click', async () => {
          saveBtn.disabled = true;
          saveBtn.textContent = 'Saving...';
          
          try {
            const component = this.model.target;
            if (!component) return;
            
            const testPublishKey = component.getTrait('test_publishable_key')?.getValue();
            const testSecretKey = component.getTrait('test_secret_key')?.getValue();
            const livePublishKey = component.getTrait('live_publishable_key')?.getValue();
            const livePrivateKey = component.getTrait('live_private_key')?.getValue();
            
            const supabase = createClient();
            const { data, error } = await supabase.auth.getUser();
            
            if (error || !data || !data.user || !data.user.email) {
              throw new Error('User not authenticated');
            }
            
            const result = await updateStripeKeys(data.user.email, {
              test_publish_key: testPublishKey || '',
              test_private_key: testSecretKey || '',
              live_publish_key: livePublishKey || '',
              live_private_key: livePrivateKey || '',
            });
            
            if (result.success) {
              alert('Stripe keys saved successfully!');
            } else {
              alert('Failed to save Stripe keys');
            }
          } catch (err) {
            console.error('Error saving keys:', err);
            alert('An error occurred while saving keys');
          } finally {
            saveBtn.disabled = false;
            saveBtn.textContent = 'Save Keys';
          }
        });
        
        return el;
      },
      noLabel: true
    });
    
    // Add a fetch product trait type
    this.editor.TraitManager.addType('fetch-product', {
      createInput() {
        const el = document.createElement('div');
        el.className = 'fetch-product-container';
        
        // Create a small info text
        const infoText = document.createElement('div');
        infoText.className = 'fetch-product-info';
        infoText.textContent = 'Enter product ID above and click to fetch details';
        el.appendChild(infoText);
        
        // Create the fetch button
        const fetchBtn = document.createElement('button');
        fetchBtn.textContent = 'Fetch Product';
        fetchBtn.className = 'fetch-product-button';
        el.appendChild(fetchBtn);
        
        // Create a status container
        const statusContainer = document.createElement('div');
        statusContainer.className = 'product-status-container';
        el.appendChild(statusContainer);
        
        // Add CSS styles
        const style = document.createElement('style');
        style.textContent = `
          .fetch-product-container {
            width: 100%;
            margin: 5px 0 15px;
            text-align: center;
          }
          
          .fetch-product-info {
            font-size: 12px;
            color: #a0a0b0;
            margin-bottom: 8px;
            text-align: left;
          }
          
          .fetch-product-button {
            background-color: #4361EE;
            color: white;
            border: none;
            border-radius: 6px;
            padding: 8px 15px;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: background-color 0.3s;
            width: 100%;
          }
          
          .fetch-product-button:hover {
            background-color: #3651D8;
          }
          
          .fetch-product-button:disabled {
            background-color: #6c7ae0;
            cursor: not-allowed;
          }
          
          .product-status-container {
            margin-top: 10px;
            font-size: 14px;
            color: #e0e0e0;
          }
          
          .product-details {
            margin-top: 10px;
            background-color: #2a2a33;
            border-radius: 6px;
            padding: 10px;
            text-align: left;
          }
          
          .product-detail-item {
            margin-bottom: 5px;
            font-size: 13px;
          }
          
          .product-detail-label {
            font-weight: 500;
            color: #a0a0b0;
          }
          
          .product-detail-value {
            color: #e0e0e0;
          }
          
          .product-link {
            color: #4361EE;
            text-decoration: underline;
            cursor: pointer;
          }
        `;
        
        el.appendChild(style);
        
        fetchBtn.addEventListener('click', async () => {
          fetchBtn.disabled = true;
          fetchBtn.textContent = 'Fetching...';
          statusContainer.innerHTML = '';
          
          try {
            const component = this.model.target;
            if (!component) return;
            
            const productId = component.getTrait('product_id')?.getValue();
            
            if (!productId) {
              statusContainer.innerHTML = '<div style="color: #ff6b6b;">Please enter a Product ID first</div>';
              return;
            }
            
            const supabase = createClient();
            const { data, error } = await supabase.auth.getUser();
            
            if (error || !data || !data.user || !data.user.email) {
              throw new Error('User not authenticated');
            }
            
            const result = await fetchStripeProduct(data.user.email, productId);
            
            if (result.success && result.data) {
              const product = result.data;
              
              // Update button text with product name if available
              if (product.name) {
                component.set('content', `Pay for ${product.name}`);
              }
              
              // Store the product info in the component for later use
              component.set('productInfo', product);
              
              // Add payment link directly to the button if available
              if (product.paymentLink) {
                // Set href attribute for the button
                component.addAttributes({
                  'data-payment-link': product.paymentLink,
                  'onclick': `window.open('${product.paymentLink}', '_blank')`
                });
              }
              
              // Show product details
              const detailsEl = document.createElement('div');
              detailsEl.className = 'product-details';
              
              let detailsHtml = `
                <div class="product-detail-item">
                  <span class="product-detail-label">Name:</span> 
                  <span class="product-detail-value">${product.name || 'N/A'}</span>
                </div>
              `;
              
              if (product.description) {
                detailsHtml += `
                  <div class="product-detail-item">
                    <span class="product-detail-label">Description:</span> 
                    <span class="product-detail-value">${product.description}</span>
                  </div>
                `;
              }
              
              if (product.paymentLink) {
                detailsHtml += `
                  <div class="product-detail-item">
                    <span class="product-detail-label">Payment Link:</span> 
                    <a class="product-link" href="${product.paymentLink}" target="_blank">
                      ${product.paymentLink.substring(0, 30)}...
                    </a>
                  </div>
                `;
              }
              
              detailsHtml += `
                <div class="product-detail-item">
                  <span class="product-detail-label">Status:</span> 
                  <span class="product-detail-value">${product.active ? 'Active' : 'Inactive'}</span>
                </div>
              `;
              
              detailsEl.innerHTML = detailsHtml;
              statusContainer.innerHTML = '<div style="color: #4ade80; margin-bottom: 10px;">✅ Product loaded successfully</div>';
              statusContainer.appendChild(detailsEl);
              
            } else {
              statusContainer.innerHTML = `<div style="color: #ff6b6b;">⚠️ ${result.error || 'Failed to fetch product'}</div>`;
              if (result.details) {
                const detailsEl = document.createElement('div');
                detailsEl.style.fontSize = '12px';
                detailsEl.style.marginTop = '5px';
                detailsEl.style.color = '#ff9494';
                detailsEl.textContent = result.details;
                statusContainer.appendChild(detailsEl);
              }
            }
          } catch (err) {
            console.error('Error fetching product:', err);
            statusContainer.innerHTML = '<div style="color: #ff6b6b;">An error occurred while fetching product</div>';
          } finally {
            fetchBtn.disabled = false;
            fetchBtn.textContent = 'Fetch Product';
          }
        });
        
        return el;
      },
      noLabel: true
    });
  }

  private registerComponent() {
    // Define the button styles
    const buttonStyles = {
      'background-color': '#4361EE',
      'color': 'white',
      'border': 'none',
      'border-radius': '28px',
      'padding': '12px 24px',
      'min-width': '200px',
      'font-size': '18px',
      'font-weight': '500',
      'text-align': 'center',
      'cursor': 'pointer',
      'transition': 'background-color 0.3s ease',
      'display': 'block',
      'margin': '0 auto'
    };

    // Define traits
    const stripeTraits = [
      {
        type: 'section-header',
        name: 'stripe_test_keys_header',
        label: 'Stripe Test Keys',
      },
      {
        type: 'text',
        name: 'test_publishable_key',
        label: 'Test Publishable Key',
        placeholder: 'pk_test_...',
      },
      {
        type: 'text',
        name: 'test_secret_key',
        label: 'Test Secret Key',
        placeholder: 'sk_test_...',
      },
      {
        type: 'section-header',
        name: 'stripe_live_keys_header',
        label: 'Stripe Live Keys',
      },
      {
        type: 'text',
        name: 'live_publishable_key',
        label: 'Live Publishable Key',
        placeholder: 'pk_live_...',
      },      {
        type: 'text',
        name: 'live_private_key',
        label: 'Live Private Key',
        placeholder: 'sk_live_...',
      },
      {
        type: 'section-header',
        name: 'company_info_header',
        label: 'Company Info',
      },
      {
        type: 'text',
        name: 'product_id',
        label: 'Product ID',
        placeholder: 'prod_...',
      },
      {
        type: 'fetch-product',
        name: 'fetch_product_button'
      }
    ];
    
    this.editor.DomComponents.addType('stripe-button', {
      isComponent: el => el.classList && el.classList.contains('stripe-button'),
      model: {
        defaults: {
          tagName: 'button',
          draggable: true,
          droppable: false,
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
          content: 'Pay with Stripe',
          traits: [
            ...stripeTraits,
            {
              type: 'save-stripe-keys',
              name: 'save_stripe_keys'
            }
          ]
        },
        init() {
          this.on('change:buttonText', this.updateContent);
          
          // Store product info in the component
          this.set('productInfo', null);
        },
        updateContent() {
          const text = this.get('buttonText');
          if (text) {
            this.set('content', text);
          }
        }
      },
      view: {
        init() {
          this.listenTo(this.model, 'change:buttonText', this.render);
        },
        onRender() {
          // Get the current element
          const el = this.el;
          
          // Get the product info from the model
          const productInfo = this.model.get('productInfo');
          
          // If we have product info with a payment link, make the button clickable in the editor
          if (productInfo && productInfo.paymentLink) {
            el.style.cursor = 'pointer';
            el.title = 'Click to open payment page';
          }
        },
        events: {
          click: 'handleClick'
        },
        handleClick(e: Event) {
          // Prevent default to avoid editor selection
          e.stopPropagation();
          
          // Get the product info
          const productInfo = this.model.get('productInfo');
          
          // If we have a payment link, open it in a new tab
          if (productInfo && productInfo.paymentLink) {
            window.open(productInfo.paymentLink, '_blank');
          }
        }
      }
    });
  }

  private registerBlock() {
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

  private addStyles() {
    this.editor.Css.addRules(`
      /* Component settings header */
      .gjs-trt-header {
        background-color: #232329;
        border-bottom: 1px solid #333;
        padding: 12px 15px;
        font-size: 16px;
        font-weight: 500;
        color: white;
      }
      
      /* Field styling */
      .gjs-trt-trait {
        padding: 5px 15px;
      }
      
      .gjs-trt-trait__label {
        font-size: 14px;
        color: #e0e0e0;
        font-weight: normal;
        margin-bottom: 8px;
      }
      
      /* Input styling */
      .gjs-field input,
      .gjs-field select {
        background-color: #2a2a33 !important;
        border: none !important;
        border-radius: 4px !important;
        color: #e0e0e0 !important;
        font-size: 14px !important;
        height: 38px !important;
        width: 100% !important;
        padding: 8px 12px !important;
      }
    `);
  }
}