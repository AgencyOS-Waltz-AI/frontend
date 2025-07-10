import type { Editor } from 'grapesjs'
import { calcomApi } from '@/components/calcom/api/client'
import type { IEventType } from '@/components/calcom/types/event'

export class CalendarComponent {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
  }

  register() {
    // Styles
    const buttonStyles = {
      'background-color': '#4361EE',
      color: 'white',
      border: 'none',
      'border-radius': '28px',
      padding: '12px 24px',
      'font-size': '14px',
      'font-weight': '500',
      'text-align': 'center',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease'
    }

    // Add this utility function
    const sanitizeEmail = (email: string) => {
      return email.replace(/[^a-zA-Z0-9]/g, '-')
    }

    // Register a custom trait type for async dropdown
    this.editor.TraitManager.addType('event-types-dropdown', {
      createInput({ trait, component }) {
        const el = document.createElement('select')
        el.style.width = '100%'
        el.style.height = '38px'
        el.style.background = '#2a2a33'
        el.style.color = '#e0e0e0'
        el.style.borderRadius = '4px'
        el.style.padding = '8px 12px'

        // Add a loading option
        const loadingOption = document.createElement('option')
        loadingOption.text = 'Loading...'
        el.add(loadingOption)

        // Fetch event types
        calcomApi
          .getEventTypes()
          .then(res => {
            el.innerHTML = '' // Clear loading
            res.data.forEach((eventType: IEventType) => {
              const option = document.createElement('option')
              option.value = eventType.slug
              option.text = `${eventType.title} / ${eventType.slug}`
              el.add(option)
            })
            // Set initial value if present
            if (trait.getValue()) {
              el.value = trait.getValue()
            }
          })
          .catch(() => {
            el.innerHTML = ''
            const errorOption = document.createElement('option')
            errorOption.text = 'Failed to load'
            el.add(errorOption)
          })

        // Set value on change
        el.onchange = e => {
          const slug = (e.target as HTMLSelectElement).value
          trait.setValue(slug)
          // Update the button href when dropdown changes
          if (component) {
            const href = getCalLink(slug)
            // console.log('href: ', href)
            component.addAttributes({ href })
          }
        }

        return el
      }
    })

    // Use the custom trait in your block
    const calendarTraits = [
      {
        type: 'event-types-dropdown',
        name: 'calendar_option',
        label: 'Select Event Type'
      }
    ]

    this.editor.DomComponents.addType('calendar-button', {
      isComponent: el =>
        el.classList && el.classList.contains('calendar-button'),
      model: {
        defaults: {
          tagName: 'a', // Make it an anchor for href
          draggable: true,
          droppable: true,
          content: '<span data-gjs-type="text">Schedule an appointment</span>',
          attributes: {
            class: 'calendar-button',
            'data-gjs-type': 'calendar-button',
            'data-is-section': 'true',
            'data-section-name': 'Calendar Button',
            'data-section-description': 'A button to schedule an appointment',
            'data-section-type': 'calendar',
            'data-block-id': 'calendar-button',
            href: '',
            target: '_blank'
          },
          style: buttonStyles,
          traits: calendarTraits,
          private: true
        },
        init() {
          this.initTextComponent()
          // Set initial href if trait is set
          const slug = this.get('calendar_option')
          if (slug) {
            const href = getCalLink(slug)
            this.addAttributes({ href })
          }
        },
        initTextComponent() {
          const components = this.components()
          if (components.length === 0) {
            const textComp = this.append(
              '<span data-gjs-type="text">Schedule an appointment</span>'
            )[0]
            if (textComp) {
              textComp.set('editable', true)
            }
          }
        },
        getButtonText() {
          const textComp = this.components().filter(comp => comp.is('text'))[0]
          return textComp ? textComp.get('content') : 'Schedule an appointment'
        },
        setButtonText(text: string) {
          const textComp = this.components().filter(comp => comp.is('text'))[0]
          if (textComp) {
            textComp.set('content', text)
          } else {
            this.append(`<span data-gjs-type="text">${text}</span>`)
          }
        },
        toJSON(opts = {}) {
          const obj = super.toJSON ? super.toJSON(opts) : { ...this.attributes }
          if (!obj.style) obj.style = this.get('style')
          return obj
        }
      },
      view: {
        onRender() {},
        events: {
          click: 'handleClick'
        },
        handleClick() {
          // Let anchor default behavior work (open link)
        }
      }
    })

    // Helper to get email from localStorage and build the link
    function getCalLink(slug: string) {
      try {
        const userInfoStr = localStorage.getItem('user')
        if (!userInfoStr) return ''
        const userInfo = JSON.parse(userInfoStr)
        const email = userInfo?.user?.email || userInfo?.userInfo?.user?.email
        if (!email) return ''
        const sanitized = sanitizeEmail(email)
        return `https://app.preprod.waltz-ai.com/cal/${sanitized}/${slug}`
      } catch {
        return ''
      }
    }
  }
}
