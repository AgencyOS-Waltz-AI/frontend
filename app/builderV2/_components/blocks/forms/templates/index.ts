export function createDefaultForm() {
    return {
      type: 'custom-form',
      attributes: {
        'data-gjs-type': 'custom-form',
        'data-section-name': 'Custom Form',
        class: 'custom-form-container'
      },
      components: [
        {
          tagName: 'div',
          attributes: { class: 'form-progress' },
          components: [
            {
              tagName: 'div',
              attributes: { class: 'step active', 'data-step': '1' },
              components: [
                {
                  tagName: 'span',
                  content: 'Step 1'
                },
              ]
            }
          ]
        },
        {
          tagName: 'form',
          attributes: {
            class: 'custom-form',
            form_name: 'Contact Form',
            form_type: 'contact',
            success_message: 'Thank you for your submission!'
          },
          components: [
            {
              tagName: 'div',
              attributes: { class: 'form-step active', 'data-step': '1' },
              components: [
                {
                  type: 'form-heading',
                  tagName: 'h3',
                  components: [
                    {
                      type: 'textnode',
                      content: 'Contact Information'
                    }
                  ]
                },
                {
                  tagName: 'div',
                  attributes: { class: 'form-group' },
                  components: [
                    {
                      type: 'form-label',
                      tagName: 'label',
                      attributes: { for: 'name' },
                      components: [
                        {
                          type: 'textnode',
                          content: 'Name'
                        }
                      ]
                    },
                    {
                      type: 'form-input',
                      tagName: 'input',
                      attributes: {
                        type: 'text',
                        id: 'name',
                        name: 'name',
                        placeholder: 'Enter Name',
                        required: true
                      }
                    }
                  ]
                },
                {
                  tagName: 'div',
                  attributes: { class: 'form-group' },
                  components: [
                    {
                      type: 'form-label',
                      tagName: 'label',
                      attributes: { for: 'email' },
                      components: [
                        {
                          type: 'textnode',
                          content: 'Email'
                        }
                      ]
                    },
                    {
                      type: 'form-input',
                      tagName: 'input',
                      attributes: {
                        type: 'email',
                        id: 'email',
                        name: 'email',
                        placeholder: 'Enter Email',
                        required: true
                      }
                    }
                  ]
                },
                {
                  tagName: 'div',
                  attributes: { class: 'form-group' },
                  components: [
                    {
                      type: 'form-label',
                      tagName: 'label',
                      attributes: { for: 'message' },
                      components: [
                        {
                          type: 'textnode',
                          content: 'Message'
                        }
                      ]
                    },
                    {
                      type: 'form-textarea',
                      tagName: 'textarea',
                      attributes: {
                        id: 'message',
                        name: 'message',
                        rows: 4,
                        placeholder: 'Your message'
                      }
                    }
                  ]
                },
                {
                  tagName: 'div',
                  attributes: { class: 'step-buttons' },
                  components: [
                    {
                      tagName: 'button',
                      attributes: {
                        type: 'submit',
                        class: 'submit-btn'
                      },
                      content: 'Submit'
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  }
  