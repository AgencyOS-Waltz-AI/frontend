import type { Editor, BlockProperties, Component } from 'grapesjs'

export interface ColumnBlockOptions {
  category?: string
  rowHeight?: number
  labelColumn?: string
  stylePrefix?: string
  addBasicStyle?: boolean
  flexGrid?: boolean
}

export function registerColumnBlocks (
  editor: Editor,
  opts: ColumnBlockOptions = {}
) {
  const {
    category      = 'Basic',
    rowHeight     = 75,
    labelColumn  = '1 Column',
    stylePrefix   = 'gjs-',
    addBasicStyle = true,
    flexGrid      = true,
  } = opts

  const clsRow  = `${stylePrefix}row`
  const clsCell = `${stylePrefix}cell`

  const styleRow = flexGrid
    ? `
    .${clsRow} {
      display: flex;
      justify-content: flex-start;
      align-items: flex-start; /* was stretch */
      flex-wrap: nowrap;
      padding: 10px;
      min-height: fit-content;
    }
    @media (max-width: 768px) {
      .${clsRow} {
        flex-wrap: wrap !important;
      }
      .${clsRow} > * {
        flex-basis: 100% !important;
        width: 100% !important;
        margin-bottom: 10px;
      }
    }`
    : `
    .${clsRow} {
      display: table;
      padding: 10px;
      width: 100%;
    }
    @media (max-width: 768px) {
      .${clsRow} {
        display: block;
      }
      .${stylePrefix}cell, .${stylePrefix}cell30, .${stylePrefix}cell70 {
        width: 100% !important;
        display: block !important;
        margin-bottom: 10px;
      }
    }`

  const styleClm = flexGrid
    ? `
    .${clsCell} {
      height: ${rowHeight}px; /* fixed height */
      min-height: ${rowHeight}px;
      flex-grow: 1;
      flex-basis: 100%;
    }
    @media (max-width: 768px) {
      .${clsCell} {
        flex-basis: 100% !important;
        width: 100% !important;
        margin-bottom: 10px;
      }
    }`
    : `
    .${clsCell} {
      width: 8%;
      display: table-cell;
      height: ${rowHeight}px; /* fixed height */
      min-height: ${rowHeight}px;
    }
    @media (max-width: 768px) {
      .${clsCell} {
        width: 100% !important;
        display: block !important;
        margin-bottom: 10px;
      }
    }`

  const styleClm30 = `
  .${stylePrefix}cell30 {
    width: 30%;
  }
  @media (max-width: 768px) {
    .${stylePrefix}cell30 {
      width: 100% !important;
      display: block !important;
      margin-bottom: 10px;
    }
  }`

  const styleClm70 = `
  .${stylePrefix}cell70 {
    width: 70%;
  }
  @media (max-width: 768px) {
    .${stylePrefix}cell70 {
      width: 100% !important;
      display: block !important;
      margin-bottom: 10px;
    }
  }`

  interface Resizer {
    tl: number
    tc: number
    tr: number
    cl: number
    cr: number
    bl: number
    bc: number
    br: number
    minDim: number
    maxDim?: number
    keyWidth?: string
    currentUnit?: string | number
    step?: number
    onMove?: () => void
  }

  // Bottom resizer – only changes row height
  const resizerBtm: Resizer = {
    tl: 0,
    tc: 0,
    tr: 0,
    cl: 0,
    cr: 0,
    bl: 0,
    bc: 1,
    br: 0,
    minDim: rowHeight + 20, // 75 + paddings
  }

  const resizerRight: Resizer = {
    ...resizerBtm,
    cr: 1,
    bc: 0,
    currentUnit: 1,
    minDim: 50, // px
    step: 1,
    keyWidth: flexGrid ? 'flex-basis' : 'width',
    onMove: () => {
      const selectedComponent = editor.getSelected()
      if (!selectedComponent) return

      const parent = selectedComponent.parent()
      if (!parent) return

      // Siblings excluding the selected component
      const siblings = parent.components().filter((c: Component) => c !== selectedComponent)
      if (!siblings.length) return

      const style = selectedComponent.getStyle()
      const basis  = style['flex-basis'] || style['width'] || '100%'
      const perc   = parseFloat(basis)
      if (isNaN(perc)) return

      const remaining = 100 - perc
      const perSibling = Math.round((remaining / siblings.length) * 100) / 100

      siblings.forEach((sib: Component) => {
        sib.setStyle({ 'flex-basis': `${perSibling}%`, width: `${perSibling}%` })
      })
    }
  }

  if (flexGrid) {
    resizerRight.keyWidth = 'flex-basis'
  }

  const rowAttr = {
    class: clsRow,
    'data-gjs-droppable': `.${clsCell}`,
    'data-gjs-resizable': resizerBtm,
    'data-gjs-name': 'Row'
  }

  const colAttr: Record<string, unknown> = {
    class: clsCell,
    'data-gjs-draggable': `.${clsRow}`,
    'data-gjs-resizable': resizerRight,
    'data-gjs-name': 'Cell'
  }

  if (flexGrid) {
    colAttr['data-gjs-unstylable'] = ['width']
    colAttr['data-gjs-stylable-require'] = ['flex-basis']
  }

  const privateCls = [
    `.${clsRow}`,
    `.${clsCell}`,
    `.${stylePrefix}cell30`,
    `.${stylePrefix}cell70`
  ]

  editor.on('selector:add', sel => {
    if (privateCls.includes(sel.getFullName())) {
      sel.set('private', 1)
    }
  })

  const attrsToString = (attrs: Record<string, unknown>) => {
    const out: string[] = []
    for (const k in attrs) {
      const v = attrs[k]
      const serialized = v instanceof Array || v instanceof Object ? JSON.stringify(v) : v
      out.push(`${k}='${serialized}'`)
    }
    return out.length ? ` ${out.join(' ')}` : ''
  }

  const attrsRow  = attrsToString(rowAttr)
  const attrsCell = attrsToString(colAttr)

  const commonBlockProps: Partial<BlockProperties> = {
    category,
    select: true
  }

  editor.DomComponents.addType('row', {
    model: {
      defaults: {
        name: 'Row',
        draggable: true,
        droppable: `.${clsCell}`,
        attributes: {
          class: clsRow,
          'data-gjs-type': 'row',
          'data-gjs-custom-type': 'flex-row',
          'data-is-section': 'true'
        },
        resizable: resizerBtm,
        style: addBasicStyle
          ? {
              display: flexGrid ? 'flex' : 'table',
              justifyContent: 'flex-start',
              alignItems: flexGrid ? 'flex-start' : undefined, // was stretch
              flexWrap: flexGrid ? 'nowrap' : undefined,
              padding: '10px',
              width: flexGrid ? undefined : '100%',
              minWidth: '100px'
            }
          : {}
      }
    }
  })

  editor.DomComponents.addType('cell', {
    model: {
      defaults: {
        name: 'Cell',
        draggable: `.${clsRow}`,
        attributes: {
          class: clsCell,
          'data-gjs-type': 'cell',
          'data-gjs-custom-type': 'flex-cell'
        },
        resizable: resizerRight,
        stylable: flexGrid ? ['flex-basis'] : ['width'],
        unstylable: flexGrid ? ['width'] : [],
        style: addBasicStyle
          ? {
              height: `${rowHeight}px`,
              minHeight: `${rowHeight}px`,
              flexGrow: flexGrid ? '1' : undefined,
              flexBasis: flexGrid ? '100%' : undefined,
              width: flexGrid ? undefined : '8%',
              display: flexGrid ? undefined : 'table-cell'
            }
          : {}
      }
    }
  })
  if(labelColumn === '1 Column'){
    editor.BlockManager.add('column1', {
      ...commonBlockProps,
      id: 'column',
      label: labelColumn,
      category,
      media: `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M2 20h20V4H2v16Zm-1 0V4a1 1 0 0 1 1-1h20a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1Z"/>
        </svg>`,
      content: `<div ${attrsRow} data-gjs-type="row" data-gjs-custom-type="flex-row" data-is-section="true" data-section-name="Full Width Section" data-section-description="A full-width single column layout" data-section-type="layout" data-block-id="column1" tagName="sect100">
        <div ${attrsCell} data-gjs-type="cell" data-gjs-custom-type="flex-cell"></div>
      </div>
      ${addBasicStyle ? `<style>
        ${styleRow}
        ${styleClm}
        ${styleClm30}
        ${styleClm70}
      </style>` : ''}`
    })
  }
  if(labelColumn === '2 Column'){
    editor.BlockManager.add('column2', {
      ...commonBlockProps,
      label: labelColumn,
      media: `<svg viewBox="0 0 23 24">
        <path fill="currentColor" d="M2 20h8V4H2v16Zm-1 0V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1ZM13 20h8V4h-8v16Zm-1 0V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1Z"/>
      </svg>`,
      content: `<div ${attrsRow} data-gjs-type="row" data-gjs-custom-type="flex-row" data-is-section="true" data-section-name="Two Equal Columns" data-section-description="A layout with two equal-width columns" data-section-type="layout" data-block-id="column2" tagName="sect50">
        <div ${attrsCell} data-gjs-type="cell" data-gjs-custom-type="flex-cell"></div>
        <div ${attrsCell} data-gjs-type="cell" data-gjs-custom-type="flex-cell"></div>
      </div>
      ${
        addBasicStyle
          ? `<style>
          ${styleRow}
          ${styleClm}
        </style>`
          : ''
      }`
    })
  }
  if(labelColumn === '3 Column'){
    editor.BlockManager.add('column3', {
      ...commonBlockProps,
      label: labelColumn,
      media: `<svg viewBox="0 0 23 24">
        <path fill="currentColor" d="M2 20h4V4H2v16Zm-1 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1ZM17 20h4V4h-4v16Zm-1 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1ZM9.5 20h4V4h-4v16Zm-1 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1Z"/>
      </svg>`,
      content: `<div ${attrsRow} data-gjs-type="row" data-gjs-custom-type="flex-row" data-is-section="true" data-section-name="Three Equal Columns" data-section-description="A layout with three equal-width columns" data-section-type="layout" data-block-id="column3" tagName="sect33">
        <div ${attrsCell} data-gjs-type="cell" data-gjs-custom-type="flex-cell"></div>
        <div ${attrsCell} data-gjs-type="cell" data-gjs-custom-type="flex-cell"></div>
        <div ${attrsCell} data-gjs-type="cell" data-gjs-custom-type="flex-cell"></div>
      </div>
      ${
        addBasicStyle
          ? `<style>
          ${styleRow}
          ${styleClm}
        </style>`
          : ''
      }`
    })
  }
  if(labelColumn === '3-7 Column'){
    editor.BlockManager.add('column3-7', {
      ...commonBlockProps,
      label: labelColumn,
      media: `<svg viewBox="0 0 24 24">
        <path fill="currentColor" d="M2 20h5V4H2v16Zm-1 0V4a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1ZM10 20h12V4H10v16Zm-1 0V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1Z"/>
      </svg>`,
      content: `<div ${attrsRow} data-gjs-type="row" data-gjs-custom-type="flex-row" data-is-section="true" data-section-name="30/70 Split Columns" data-section-description="A layout with 30% and 70% width columns" data-section-type="layout" data-block-id="column3-7" tagName="sect37">
        <div ${attrsCell} style='${flexGrid ? 'flex-basis' : 'width'}: 30%;' data-gjs-type="cell" data-gjs-custom-type="flex-cell"></div>
        <div ${attrsCell} style='${flexGrid ? 'flex-basis' : 'width'}: 70%;' data-gjs-type="cell" data-gjs-custom-type="flex-cell"></div>
      </div>
      ${
        addBasicStyle
          ? `<style>
          ${styleRow}
          ${styleClm}
          ${styleClm30}
          ${styleClm70}
        </style>`
          : ''
      }`
    })
  }
}