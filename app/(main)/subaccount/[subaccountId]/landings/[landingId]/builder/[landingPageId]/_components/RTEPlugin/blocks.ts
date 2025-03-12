import type { Editor, BlockProperties } from 'grapesjs'
import { PluginOptions } from '.'

export default function (editor: Editor, opts: Required<PluginOptions>) {
  const bm = editor.BlockManager
  const { category, blocks, stylePrefix, addBasicStyle } = opts
  const clsRTE = `${stylePrefix}rte`

  // Define styles with proper scoping
  const styleRTE = `
    .${clsRTE} {
      padding: 10px;
      min-height: 100px;
      background-color: #fff;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    .${clsRTE}-toolbar {
      display: flex;
      gap: 5px;
      padding: 5px;
      background-color: #f5f5f5;
      border-bottom: 1px solid #ddd;
    }
    .${clsRTE}-action {
      padding: 5px 10px;
      background-color: #fff;
      border: 1px solid #ddd;
      border-radius: 3px;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .${clsRTE}-action:hover {
      background-color: #f0f0f0;
    }
    @media (max-width: 768px) {
      .${clsRTE} {
        min-height: 50px;
      }
    }`

  if (addBasicStyle) {
    editor.Css.addRules(styleRTE)
  }

  // Define RTE attributes for component registration
  const rteAttr = {
    class: clsRTE,
    contenteditable: 'true',
    'data-gjs-type': 'rte',
    'data-gjs-name': 'Rich Text'
  }

  // Make RTE classes private
  const privateCls = [`.${clsRTE}`, `.${clsRTE}-toolbar`, `.${clsRTE}-action`]

  editor.on('selector:add', selector => {
    const fullName = selector.getFullName()
    if (privateCls.indexOf(fullName) >= 0) {
      selector.set('private', 1)
    }
  })

  // Helper function to convert attributes to string
  const attrsToString = (attrs: Record<string, unknown>) => {
    const result = []
    for (const key in attrs) {
      let value = attrs[key]
      const toParse = value instanceof Array || value instanceof Object
      value = toParse ? JSON.stringify(value) : value
      result.push(`${key}=${toParse ? `'${value}'` : `'${value}'`}`)
    }
    return result.length ? ` ${result.join(' ')}` : ''
  }

  const toAdd = (name: string) => blocks.indexOf(name) >= 0
  const attrsRTE = attrsToString(rteAttr)

  // Register RTE component
  editor.DomComponents.addType('rte', {
    model: {
      defaults: {
        name: 'Rich Text',
        draggable: true,
        droppable: false,
        attributes: { ...rteAttr },
        traits: [
          {
            type: 'text',
            name: 'name',
            label: 'Name'
          }
        ],
        toolbar: [
          {
            attributes: { class: 'fa fa-arrows' },
            command: 'tlb-move'
          },
          {
            attributes: { class: 'fa fa-clone' },
            command: 'tlb-clone'
          },
          {
            attributes: { class: 'fa fa-trash-o' },
            command: 'tlb-delete'
          }
        ]
      }
    }
  })

  // Add RTE block
  if (toAdd('rte')) {
    const blockProps: BlockProperties = {
      label: opts.labelRTE,
      category,
      attributes: { class: 'fa fa-text-width' },
      content: `<div ${attrsRTE}>
        <p>Double click to edit text</p>
      </div>`,
      select: true,
      id: 'rte'
    }
    bm.add('rte', blockProps)
  }
}
