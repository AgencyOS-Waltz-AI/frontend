import type { Editor } from 'grapesjs'
import {
  updateStripeKeys,
  getStripeKeys,
  fetchStripeProduct
} from '@/lib/queries'
import { createClient } from '@/utils/supabase/client'

interface StripeKeys {
  test_publish_key?: string
  test_private_key?: string
  live_publish_key?: string
  live_private_key?: string
}

export const getStripeTraits = () => [
  {
    type: 'button',
    name: 'custom_action_button',
    text: 'Download Guide',
    // label:'',
  },
  {
    type: 'section-header',
    name: 'stripe_test_keys_header',
    label: 'Stripe Test Keys'
  },
  {
    type: 'text',
    name: 'test_publishable_key',
    label: 'Test Publishable Key',
    placeholder: 'pk_test_...'
  },
  {
    type: 'text',
    name: 'test_secret_key',
    label: 'Test Secret Key',
    placeholder: 'sk_test_...'
  },
  {
    type: 'section-header',
    name: 'stripe_live_keys_header',
    label: 'Stripe Live Keys'
  },
  {
    type: 'text',
    name: 'live_publishable_key',
    label: 'Live Publishable Key',
    placeholder: 'pk_live_...'
  },
  {
    type: 'text',
    name: 'live_private_key',
    label: 'Live Private Key',
    placeholder: 'sk_live_...'
  },
  {
    type: 'section-header',
    name: 'company_info_header',
    label: 'Company Info'
  },
  {
    type: 'text',
    name: 'product_id',
    label: 'Product ID',
    placeholder: 'prod_...'
  },
  {
    type: 'fetch-product',
    name: 'fetch_product_button'
  },
  // {
  //   type: 'button',
  //   name: 'custom_action_button',
  //   text: 'Download Guide',
  //   label:'',
  // }
]

export class StripeTraits {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
  }

  register() {
    this.registerButtonTrait()
    this.registerSectionHeaderTrait()
    this.registerSaveKeysTrait()
    this.registerFetchProductTrait()
  }

  private registerSectionHeaderTrait() {
    this.editor.TraitManager.addType('section-header', {
      createInput({ trait }) {
        const el = document.createElement('div')
        el.className = 'section-header'
        el.innerHTML = `
          <div class="stripe-header">
            <div class="header-text">${trait.get('label')}</div>
            <div class="info-icon">i</div>
          </div>
        `

        // Add inline styling to fix the info icon appearance
        const style = document.createElement('style')
        style.textContent = `
          .section-header {
            margin: 15px 0;
            width: 100%;
          }
          
          .stripe-header {
            display: flex;
            gap: 10px;
            align-items: center;
            width: 100%;
            font-weight: 400;
            background-color: #373d49 !important;
          }
          
          .header-text {
            font-size: 14px;
            font-weight: 500;
            color: #ffffff;
          }
          
          .info-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            border: 1px solid rgba(255, 255, 255, 0.3);
            color: rgba(255, 255, 255, 0.8);
            font-style: italic;
            font-weight: normal;
            background: transparent;
            cursor: pointer;
          }
        `

        el.appendChild(style)
        return el
      },
      noLabel: true,
      onUpdate() {
        return ''
      }
    })
  }

  private registerSaveKeysTrait() {
    this.editor.TraitManager.addType('save-stripe-keys', {
      createInput() {
        const el = document.createElement('div')
        el.className = 'save-keys-container'

        const saveBtn = document.createElement('button')
        saveBtn.textContent = 'Save Keys'
        saveBtn.className = 'save-keys-button'
        saveBtn.disabled = true // Start with button disabled
        el.appendChild(saveBtn)

        // Add CSS style for the save button
        const style = document.createElement('style')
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
        `

        el.appendChild(style)

        // Function to check if any input has value and enable/disable button
        const checkInputsAndToggleButton = () => {
          const inputs = [
            document.querySelector('input[placeholder="pk_test_..."]'),
            document.querySelector('input[placeholder="sk_test_..."]'),
            document.querySelector('input[placeholder="pk_live_..."]'),
            document.querySelector('input[placeholder="sk_live_..."]')
          ]

          // Enable button if any input has a value
          const hasValue = inputs.some(
            input => input && (input as HTMLInputElement).value.trim() !== ''
          )

          saveBtn.disabled = !hasValue
        }

        // Set up event listeners to check inputs when they change
        setTimeout(() => {
          const inputs = [
            document.querySelector('input[placeholder="pk_test_..."]'),
            document.querySelector('input[placeholder="sk_test_..."]'),
            document.querySelector('input[placeholder="pk_live_..."]'),
            document.querySelector('input[placeholder="sk_live_..."]')
          ]

          inputs.forEach(input => {
            if (input) {
              input.addEventListener('input', checkInputsAndToggleButton)
            }
          })

          // Initial check in case inputs are prefilled
          checkInputsAndToggleButton()
        }, 600)

        // Load keys when component is initialized
        setTimeout(async () => {
          try {
            const component = this.model.target
            if (!component) return

            const supabase = createClient()
            const { data, error } = await supabase.auth.getUser()

            if (error || !data || !data.user || !data.user.email) return

            const result = await getStripeKeys(data.user.email)
            // console.log('result', result)
            if (result.success && result.data) {
              const keys = result.data as StripeKeys

              if (keys.test_publish_key) {
                const input = document.querySelector(
                  'input[placeholder="pk_test_..."]'
                )
                if (input) {
                  ;(input as HTMLInputElement).value = keys.test_publish_key
                }
              }
              if (keys.test_private_key) {
                const input = document.querySelector(
                  'input[placeholder="sk_test_..."]'
                )
                if (input) {
                  ;(input as HTMLInputElement).value = keys.test_private_key
                }
              }
              if (keys.live_publish_key) {
                const input = document.querySelector(
                  'input[placeholder="pk_live_..."]'
                )
                if (input) {
                  ;(input as HTMLInputElement).value = keys.live_publish_key
                }
              }
              if (keys.live_private_key) {
                const input = document.querySelector(
                  'input[placeholder="sk_live_..."]'
                )
                if (input) {
                  ;(input as HTMLInputElement).value = keys.live_private_key
                }
              }

              // Check if any input has value after loading keys
              checkInputsAndToggleButton()
            }
          } catch (err) {
            console.error('Error loading keys:', err)
          }
        }, 500)

        saveBtn.addEventListener('click', async () => {
          saveBtn.disabled = true
          saveBtn.textContent = 'Saving...'

          try {
            const component = this.model.target
            if (!component) return

            const testPublishKey = component
              .getTrait('test_publishable_key')
              ?.getValue()
            const testSecretKey = component
              .getTrait('test_secret_key')
              ?.getValue()
            const livePublishKey = component
              .getTrait('live_publishable_key')
              ?.getValue()
            const livePrivateKey = component
              .getTrait('live_private_key')
              ?.getValue()

            const supabase = createClient()
            const { data, error } = await supabase.auth.getUser()

            if (error || !data || !data.user || !data.user.email) {
              throw new Error('User not authenticated')
            }

            const result = await updateStripeKeys(data.user.email, {
              test_publish_key: testPublishKey || '',
              test_private_key: testSecretKey || '',
              live_publish_key: livePublishKey || '',
              live_private_key: livePrivateKey || ''
            })

            if (result.success) {
              alert('Stripe keys saved successfully!')
            } else {
              alert('Failed to save Stripe keys')
            }
          } catch (err) {
            console.error('Error saving keys:', err)
            alert('An error occurred while saving keys')
          } finally {
            // Re-check inputs after saving
            checkInputsAndToggleButton()
            saveBtn.textContent = 'Save Keys'
          }
        })

        return el
      },
      noLabel: true
    })
  }

  private registerFetchProductTrait() {
    this.editor.TraitManager.addType('fetch-product', {
      createInput() {
        const el = document.createElement('div')
        el.className = 'fetch-product-container'

        // Create mode toggle container
      const toggleContainer = document.createElement('div')
      toggleContainer.className = 'mode-toggle-container'
      
      // Create toggle switch
      const toggleSwitch = document.createElement('div')
      toggleSwitch.className = 'toggle-switch'
      
      // Create toggle input
      const toggleInput = document.createElement('input')
      toggleInput.type = 'checkbox'
      toggleInput.id = 'stripe-mode-toggle'
      toggleInput.className = 'toggle-input'
      
      // Create toggle label
      const toggleLabel = document.createElement('label')
      toggleLabel.htmlFor = 'stripe-mode-toggle'
      toggleLabel.className = 'toggle-label'
      
      // Create mode text
      const modeText = document.createElement('span')
      modeText.className = 'mode-text'
      modeText.textContent = 'Test Mode'
      
      // Assemble toggle components
      toggleSwitch.appendChild(toggleInput)
      toggleSwitch.appendChild(toggleLabel)
      toggleContainer.appendChild(modeText)
      toggleContainer.appendChild(toggleSwitch)
      el.appendChild(toggleContainer)

        // Create a small info text
        const infoText = document.createElement('div')
        infoText.className = 'fetch-product-info'
        infoText.textContent =
          'Enter product ID above and click to fetch details'
        el.appendChild(infoText)

        // Create the fetch button
        const fetchBtn = document.createElement('button')
        fetchBtn.textContent = 'Fetch Product'
        fetchBtn.className = 'fetch-product-button'
        fetchBtn.disabled = true // Start with button disabled
        el.appendChild(fetchBtn)

        // Create a status container
        const statusContainer = document.createElement('div')
        statusContainer.className = 'product-status-container'
        el.appendChild(statusContainer)

        // Add CSS styles
        const style = document.createElement('style')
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

          .mode-toggle-container {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
          margin-bottom: 12px;
        }
        
        .mode-text {
          font-size: 12px;
          color: #a0a0b0;
        }
        
        .toggle-switch {
          position: relative;
          width: 40px;
          height: 20px;
        }
        
        .toggle-input {
          opacity: 0;
          width: 0;
          height: 0;
        }
        
        .toggle-label {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #2a2a33;
          transition: .4s;
          border-radius: 20px;
        }
        
        .toggle-label:before {
          position: absolute;
          content: "";
          height: 16px;
          width: 16px;
          left: 2px;
          bottom: 2px;
          background-color: #4361EE;
          transition: .4s;
          border-radius: 50%;
        }
        
        .toggle-input:checked + .toggle-label {
          background-color: #2a2a33;
        }
        
        .toggle-input:checked + .toggle-label:before {
          transform: translateX(20px);
          background-color: #ff4444;
        }
        `

        el.appendChild(style)

         // Update mode text when toggle changes
      toggleInput.addEventListener('change', () => {
        modeText.textContent = toggleInput.checked ? 'Live Mode' : 'Test Mode'
      })

        // Function to check if product ID is valid and enable/disable fetch button
        const checkProductIdAndToggleButton = () => {
          const productIdInput = document.querySelector(
            'input[placeholder="prod_..."]'
          )
          fetchBtn.disabled =
            !productIdInput ||
            (productIdInput as HTMLInputElement).value.trim() === ''
        }

        // Set up event listener to check product ID when it changes
        setTimeout(() => {
          const productIdInput = document.querySelector(
            'input[placeholder="prod_..."]'
          )
          if (productIdInput) {
            productIdInput.addEventListener(
              'input',
              checkProductIdAndToggleButton
            )
          }
          // Initial check in case product ID is prefilled
          checkProductIdAndToggleButton() // Ensure the button state is checked initially
        }, 600)

        fetchBtn.addEventListener('click', async () => {
          const saveBtn = document.querySelector(
            '.save-keys-button'
          ) as HTMLButtonElement
          fetchBtn.disabled = true // Disable fetch button while fetching
          saveBtn.disabled = true // Disable save button while fetching
          fetchBtn.textContent = 'Fetching...'
          statusContainer.innerHTML = ''

          try {
            const component = this.model.target
            if (!component) return

            const productId = component.getTrait('product_id')?.getValue()

            if (!productId) {
              statusContainer.innerHTML =
                '<div style="color: #ff6b6b;">Please enter a Product ID first</div>'
              return
            }

            const supabase = createClient()
            const { data, error } = await supabase.auth.getUser()

            if (error || !data || !data.user || !data.user.email) {
              throw new Error('User not authenticated')
            }

            // Get the current mode from the toggle
            const isLiveMode = toggleInput.checked
            // console.log("IS LIVE MODE",isLiveMode)

            // Update the user's stripe_mode before fetching the product
            await updateStripeKeys(data.user.email, {
              stripe_mode: isLiveMode ? 'LIVE' : 'TEST'
            })

            const result = await fetchStripeProduct(data.user.email, productId)

            // console.log('result', result)

            if (result.success && result.data) {
              const product = result.data

              // Update button text with product name if available
              if (product.name) {
                try {
                  // Direct DOM update as a fallback
                  const el = component.getEl()
                  if (el) {
                    // First clear the button
                    el.innerHTML = ''

                    // Then add the new text
                    const textNode = document.createElement('span')
                    textNode.innerText = `Pay for ${product.name}`
                    el.appendChild(textNode)
                  }

                  // Also try to update via GrapesJS API
                  component.components().reset()
                  component.append({
                    type: 'text',
                    content: `Pay for ${product.name}`,
                    attributes: { 'data-gjs-type': 'text' },
                    editable: true
                  })
                } catch (err) {
                  console.error('Error updating button text:', err)
                  // Ultimate fallback: just set the content directly
                  component.set(
                    'content',
                    `<span data-gjs-type="text">Pay for ${product.name}</span>`
                  )
                }
              }

              // Store the product info in the component for later use
              component.set('productInfo', product)

              // Add payment link directly to the button if available
              if (product.paymentLink) {
                // Set href attribute for the button
                component.addAttributes({
                  'data-payment-link': product.paymentLink
                })
              }

              // Show product details
              const detailsEl = document.createElement('div')
              detailsEl.className = 'product-details'

              let detailsHtml = `
                <div class="product-detail-item">
                  <span class="product-detail-label">Name:</span> 
                  <span class="product-detail-value">${product.name || 'N/A'}</span>
                </div>
              `

              if (product.description) {
                detailsHtml += `
                  <div class="product-detail-item">
                    <span class="product-detail-label">Description:</span> 
                    <span class="product-detail-value">${product.description}</span>
                  </div>
                `
              }

              if (product.paymentLink) {
                detailsHtml += `
                  <div class="product-detail-item">
                    <span class="product-detail-label">Payment Link:</span>
                    <a href="${product.paymentLink}" class="product-link" onclick="window.open('${product.paymentLink}', '_blank')">${product.paymentLink}</a>
                  </div>
                `
              }

              detailsHtml += `
                <div class="product-detail-item">
                  <span class="product-detail-label">Status:</span> 
                  <span class="product-detail-value">${product.active ? 'Active' : 'Inactive'}</span>
                </div>
              `

              detailsEl.innerHTML = detailsHtml
              statusContainer.innerHTML =
                '<div style="color: #4ade80; margin-bottom: 10px;">✅ Product loaded successfully</div>'
              statusContainer.appendChild(detailsEl)
            } else {
              statusContainer.innerHTML = `<div style="color: #ff6b6b;">⚠️ ${result.error || 'Failed to fetch product'}</div>`
              if (result.details) {
                const detailsEl = document.createElement('div')
                detailsEl.style.fontSize = '12px'
                detailsEl.style.marginTop = '5px'
                detailsEl.style.color = '#ff9494'
                detailsEl.textContent = result.details
                statusContainer.appendChild(detailsEl)
              }
            }
          } catch (err) {
            console.error('Error fetching product:', err)
            statusContainer.innerHTML =
              '<div style="color: #ff6b6b;">An error occurred while fetching product</div>'
          } finally {
            fetchBtn.disabled = false // Re-enable fetch button
            saveBtn.disabled = false // Re-enable save button
            fetchBtn.textContent = 'Fetch Product'
          }
        })

        return el
      },
      noLabel: true
    })
  }
  private registerButtonTrait() {
    this.editor.TraitManager.addType('button', {
      createInput({ trait }) {
        const el = document.createElement('div');
        el.className = 'button-trait-container';
  
        const button = document.createElement('button');
        button.textContent = 'Download Guide';
        button.className = 'button-trait';;
        button.className = 'button-trait';
        
        // Make button take full width if specified
        if (trait.get('full')) {
          button.style.width = '100%';
        }
        
        // Add CSS styles for the button
        const style = document.createElement('style');
        style.textContent = `
          .button-trait-container {
            text-align: center;
          }
          .button-trait {
            color: #4361EE;
            border: none;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: background-color 0.3s;
          }
        `;
        
        el.appendChild(style);
        el.appendChild(button);
        
        // Add the click handler
        button.addEventListener('click', () => {
          const pdfUrl = '/pdf/stripeguide.pdf';
          if (pdfUrl) {
            // Create temporary link for download
            const link = document.createElement('a');
            link.href = pdfUrl;
            link.setAttribute('download', ''); // Forces download instead of navigation
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }
          else {
            // console.log("pdf not found")
          }
        });
        
        return el;
      },
      noLabel: true,
    });
  }
}

