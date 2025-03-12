import type { Plugin } from 'grapesjs'
import { createColorPicker } from './colorPicker'
import './styles.css'

export const RTE_PLUGIN_ID = 'gjs-rte-extensions'

export type PluginOptions = {
  stylePrefix?: string
  darkColorPicker?: boolean
  category?: string
  blocks?: string[]
  addBasicStyle?: boolean
  labelRTE?: string
}

interface CustomRTE {
  exec: (command: string, value?: string) => void
  focusManager?: {
    hasFocus?: boolean
    blur: (force?: boolean) => void
  }
  focus: () => void
}

const plugin: Plugin<PluginOptions> = (editor, opts = {}) => {
  const config = {
    stylePrefix: 'gjs-',
    darkColorPicker: true,
    ...opts
  }

  // Get the toolbar element
  const getToolbarEl = () => editor.RichTextEditor.getToolbarEl()

  // Focus helper function
  const focus = (el: HTMLElement, rte: CustomRTE) => {
    if (rte?.focusManager?.hasFocus) {
      return
    }
    el.contentEditable = 'true'
    rte?.focus()
  }

  // Configure custom RTE
  editor.setCustomRte({
    enable(el, rte) {
      // If already exists just focus
      if (rte) {
        focus(el, rte)
        return rte
      }

      // Initialize RTE
      const rteInstance = {
        exec: (command: string, value?: string) => {
          document.execCommand(command, false, value)
        },
        focus: () => el.focus(),
        focusManager: {
          hasFocus: false,
          blur: (force?: boolean) => {
            if (force) {
              el.blur()
            }
          }
        }
      }

      // Base formatting actions
      editor.RichTextEditor.add('bold', {
        icon: '<b>B</b>',
        attributes: { title: 'Bold' },
        result: rte => rte.exec('bold')
      })

      editor.RichTextEditor.add('italic', {
        icon: '<i>I</i>',
        attributes: { title: 'Italic' },
        result: rte => rte.exec('italic')
      })

      editor.RichTextEditor.add('underline', {
        icon: '<u>U</u>',
        attributes: { title: 'Underline' },
        result: rte => rte.exec('underline')
      })

      editor.RichTextEditor.add('strikethrough', {
        icon: '<s>S</s>',
        attributes: { title: 'Strike-through' },
        result: rte => rte.exec('strikeThrough')
      })

      editor.RichTextEditor.add('subscript', {
        icon: 'x<sub>2</sub>',
        attributes: { title: 'Subscript' },
        result: rte => rte.exec('subscript')
      })

      editor.RichTextEditor.add('superscript', {
        icon: 'x<sup>2</sup>',
        attributes: { title: 'Superscript' },
        result: rte => rte.exec('superscript')
      })

      // Font options
      editor.RichTextEditor.add('color', {
        icon: '<i class="fa fa-tint"></i>',
        attributes: { title: 'Text Color' },
        result: rte => {
          const colorPicker = createColorPicker({
            onChange: color => {
              rte.exec('foreColor', color)
              colorPicker.remove()
            },
            dark: config.darkColorPicker
          })
          const toolbar = getToolbarEl()
          const button = toolbar.querySelector(
            '.gjs-rte-action[title="Text Color"]'
          )
          if (button) {
            const rect = button.getBoundingClientRect()
            const picker = colorPicker.getElement()
            picker.style.top = `${rect.bottom + 5}px`
            picker.style.left = `${rect.left}px`
            document.body.appendChild(picker)
          }
        }
      })

      editor.RichTextEditor.add('hilite', {
        icon: '<i class="fa fa-paint-brush"></i>',
        attributes: { title: 'Background Color' },
        result: rte => {
          const colorPicker = createColorPicker({
            onChange: color => {
              rte.exec('hiliteColor', color)
              colorPicker.remove()
            },
            dark: config.darkColorPicker
          })
          const button = getToolbarEl().querySelector(
            '.gjs-rte-action[title="Background Color"]'
          )
          if (button) {
            const rect = button.getBoundingClientRect()
            const picker = colorPicker.getElement()
            picker.style.top = `${rect.bottom + 5}px`
            picker.style.left = `${rect.left}px`
            document.body.appendChild(picker)
          }
        }
      })

      // Font size
      editor.RichTextEditor.add('fontSize', {
        icon: '<i class="fa fa-text-height"></i>',
        attributes: { title: 'Font Size' },
        result: rte => {
          const sizes = ['8', '10', '12', '14', '16', '18', '24', '36']
          const dropdown = document.createElement('div')
          dropdown.className = 'gjs-rte-dropdown'
          dropdown.innerHTML = sizes
            .map(
              size =>
                `<div class="gjs-rte-dropdown-item" data-size="${size}">${size}px</div>`
            )
            .join('')

          dropdown.addEventListener('click', e => {
            const target = e.target as HTMLElement
            if (target.classList.contains('gjs-rte-dropdown-item')) {
              const size = target.dataset.size
              rte.exec('fontSize', size)
              dropdown.remove()
            }
          })

          const button = getToolbarEl().querySelector(
            '.gjs-rte-action[title="Font Size"]'
          )
          if (button) {
            const rect = button.getBoundingClientRect()
            dropdown.style.top = `${rect.bottom + 5}px`
            dropdown.style.left = `${rect.left}px`
            document.body.appendChild(dropdown)
          }
        }
      })

      // Font family
      const fontFamilies = [
        'Arial',
        'Arial Black',
        'Comic Sans MS',
        'Courier New',
        'Georgia',
        'Impact',
        'Tahoma',
        'Times New Roman',
        'Verdana'
      ]

      editor.RichTextEditor.add('fontFamily', {
        icon: '<i class="fa fa-font"></i>',
        attributes: { title: 'Font Family' },
        result: rte => {
          const dropdown = document.createElement('div')
          dropdown.className = 'gjs-rte-dropdown'
          dropdown.innerHTML = fontFamilies
            .map(
              font =>
                `<div class="gjs-rte-dropdown-item" style="font-family: ${font}">${font}</div>`
            )
            .join('')

          dropdown.addEventListener('click', e => {
            const target = e.target as HTMLElement
            if (target.classList.contains('gjs-rte-dropdown-item')) {
              const font = target.style.fontFamily
              rte.exec('fontName', font)
              dropdown.remove()
            }
          })

          const button = getToolbarEl().querySelector(
            '.gjs-rte-action[title="Font Family"]'
          )
          if (button) {
            const rect = button.getBoundingClientRect()
            dropdown.style.top = `${rect.bottom + 5}px`
            dropdown.style.left = `${rect.left}px`
            document.body.appendChild(dropdown)
          }
        }
      })

      // Headings
      const headings = [1, 2, 3, 4, 5, 6]
      headings.forEach(level => {
        editor.RichTextEditor.add(`h${level}`, {
          icon: `<span>H${level}</span>`,
          attributes: { title: `Heading ${level}` },
          result: rte => rte.exec('formatBlock', `h${level}`)
        })
      })

      // Paragraph and formatting
      editor.RichTextEditor.add('paragraph', {
        icon: '¶',
        attributes: { title: 'Paragraph' },
        result: rte => rte.exec('formatBlock', 'p')
      })

      editor.RichTextEditor.add('quote', {
        icon: '❝',
        attributes: { title: 'Quote' },
        result: rte => rte.exec('formatBlock', 'blockquote')
      })

      editor.RichTextEditor.add('clear-formatting', {
        icon: '⌫',
        attributes: { title: 'Clear Formatting' },
        result: rte => {
          rte.exec('removeFormat')
          rte.exec('formatBlock', 'p')
        }
      })

      // Indent/Outdent
      editor.RichTextEditor.add('indent', {
        icon: '→',
        attributes: { title: 'Indent' },
        result: rte => rte.exec('indent')
      })

      editor.RichTextEditor.add('outdent', {
        icon: '←',
        attributes: { title: 'Outdent' },
        result: rte => rte.exec('outdent')
      })

      // Lists
      editor.RichTextEditor.add('ordered-list', {
        icon: '1.',
        attributes: { title: 'Ordered List' },
        result: rte => rte.exec('insertOrderedList')
      })

      editor.RichTextEditor.add('unordered-list', {
        icon: '•',
        attributes: { title: 'Unordered List' },
        result: rte => rte.exec('insertUnorderedList')
      })

      // Alignment
      const alignments = [
        { name: 'left', icon: '⌈', command: 'justifyLeft' },
        { name: 'center', icon: '≡', command: 'justifyCenter' },
        { name: 'right', icon: '⌉', command: 'justifyRight' },
        { name: 'justify', icon: '☰', command: 'justifyFull' }
      ]

      alignments.forEach(({ name, icon, command }) => {
        editor.RichTextEditor.add(`align-${name}`, {
          icon,
          attributes: { title: `Align ${name}` },
          result: rte => rte.exec(command)
        })
      })

      focus(el, rteInstance)
      return rteInstance
    },

    disable(el, rte) {
      el.contentEditable = 'false'
      rte?.focusManager?.blur(true)
    },

    getContent(el) {
      return el.innerHTML
    },

    // Enable content parsing for better integration
    parseContent: true
  })

  // Return plugin
  return {
    id: RTE_PLUGIN_ID
  }
}

export default plugin
