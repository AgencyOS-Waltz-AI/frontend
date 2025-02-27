import { Editor } from 'grapesjs'
import type { BlockProperties } from 'grapesjs'

const linkButtonComponent = (editor: Editor) => {
  // Helper function to check if in preview mode
  const checkIfInPreview = (ev: Event) => {
    if (!editor.Commands.isActive('preview')) {
      ev.preventDefault()
    } else {
      const model = (ev.target as HTMLElement).closest(
        '[data-gjs-type="link-button"]'
      )
      if (model) {
        const url = model.getAttribute('data-url')
        const target = model.getAttribute('data-target')
        if (url) {
          window.open(url, target || '_self')
        }
      }
    }
  }

  editor.DomComponents.addType('link-button', {
    isComponent: el => el.tagName === 'BUTTON',
    extend: 'button',
    model: {
      defaults: {
        tagName: 'button',
        attributes: {
          'data-gjs-type': 'link-button',
          'aria-label': 'Link button',
          'data-testid': 'link-button',
          title: ''
        },
        traits: [
          {
            type: 'text',
            label: 'Text',
            name: 'text',
            changeProp: true
          },
          {
            type: 'text',
            label: 'Title',
            name: 'title',
            placeholder: 'Enter tooltip text',
            changeProp: true
          },
          {
            type: 'text',
            label: 'Href',
            name: 'url',
            placeholder: 'https://example.com',
            changeProp: true
          },
          {
            type: 'select',
            label: 'Target',
            name: 'target',
            options: [
              { id: '_self', name: 'This window' },
              { id: '_blank', name: 'New window' }
            ],
            changeProp: true
          },
          {
            type: 'text',
            name: 'aria-label',
            label: 'Aria Label'
          }
        ],
        text: 'Click me',
        url: '',
        target: '_self',
        style: {
          padding: '10px 20px',
          margin: '10px',
          display: 'inline-block',
          'text-align': 'center',
          'background-color': '#0d6efd',
          color: 'white',
          border: 'none',
          'border-radius': '4px',
          cursor: 'pointer'
        }
      },
      init() {
        this.on('change:text', this.onTextChange)
        this.on('change:url', this.updateWrapper)
        this.on('change:target', this.updateWrapper)
        this.on('change:title', this.updateTooltip)
      },
      onTextChange() {
        this.set('content', this.get('text'))
      },
      updateTooltip() {
        const title = this.get('title')
        this.set('attributes', {
          ...this.getAttributes(),
          title
        })
      },
      updateWrapper() {
        const url = this.get('url')
        const target = this.get('target')

        this.set('attributes', {
          ...this.getAttributes(),
          'data-url': url,
          'data-target': target
        })
      }
    },
    view: {
      events: {
        click: checkIfInPreview,
        dblclick: 'onActive'
      },
      onActive(ev: Event) {
        if (ev) ev.preventDefault()
        const textTrait = this.model.getTrait('text')
        if (textTrait) {
          textTrait.trigger('active')
        }
      },
      onRender() {
        const model = this.model
        const buttonEl = this.el
        const url = model.get('url')
        const target = model.get('target')
        const title = model.get('title')

        if (title) {
          buttonEl.title = title
        }

        buttonEl.setAttribute('data-url', url || '')
        buttonEl.setAttribute('data-target', target || '_self')
      }
    }
  })

  // Define block properties separately
  const blockProperties: BlockProperties = {
    label: 'Link Button',
    media: `<svg viewBox="0 0 24 24">
    <path fill="currentColor" d="M20 20.5C20 21.3 19.3 22 18.5 22H13C12.6 22 12.3 21.9 12 21.6L8 17.4L8.7 16.6C8.9 16.4 9.2 16.3 9.5 16.3H9.7L12 18V9C12 8.4 12.4 8 13 8S14 8.4 14 9V13.5L15.2 13.6L19.1 15.8C19.6 16 20 16.6 20 17.1V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.1 2.9 14 4 14H8V12H4V4H20V12H18V14H20C21.1 14 22 13.1 22 12V4C22 2.9 21.1 2 20 2Z" />
    </svg>`,
    category: 'Basic',
    content: {
      type: 'link-button',
      content: 'Click me'
    }
  }

  // Add the block using the properties
  editor.BlockManager.add('link-button', blockProperties)
}

export default linkButtonComponent
