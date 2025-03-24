import React from 'react'
import { createRoot, Root } from 'react-dom/client'
import type { Editor } from 'grapesjs'
import { SETTINGS_BUTTON_ID } from './SettingsConstants'
import { registerSettingsCommand } from './SettingsCommands'

export const setupSettingsButton = (
  editor: Editor,
  onSelectionChange: (values: string[]) => void,
  fetchTags: () => Promise<{ value: string; label: string }[]>
): (() => void) => {
  const iconWrapper: HTMLDivElement = document.createElement('div')
  const root: Root = createRoot(iconWrapper)

  root.render(
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <path d='M3 6h18'></path>
      <path d='M3 12h18'></path>
      <path d='M3 18h18'></path>
    </svg>
  )

  editor.Panels.addButton('views', {
    id: SETTINGS_BUTTON_ID,
    className: 'gjs-pn-btn',
    label: iconWrapper,
    command: registerSettingsCommand(onSelectionChange, fetchTags),
    active: false
  })

  return (): void => root.unmount()
}
