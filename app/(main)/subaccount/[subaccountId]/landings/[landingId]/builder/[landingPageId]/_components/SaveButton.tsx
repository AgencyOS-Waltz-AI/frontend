import { Save } from 'lucide-react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import type { Editor } from 'grapesjs'
import { SAVE_BUTTON_ID, SAVE_COMMAND } from './headerConstants'

export const setupSaveButton = (editor: Editor) => {
  const iconWrapper = document.createElement('div')
  const root = createRoot(iconWrapper)
  
  root.render(<Save size={20} color="#ffffff" />)

  editor.Panels.addButton('options', {
    id: SAVE_BUTTON_ID,
    className: 'custom-button',
    label: iconWrapper,
    command: SAVE_COMMAND,
    attributes: {}
  })

  return () => root.unmount()
}