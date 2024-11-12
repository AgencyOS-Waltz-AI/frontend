import type { Plugin } from 'grapesjs'
import { setupSaveButton } from './SaveButton.tsx'
import { registerSaveCommand } from './headerCommands'
import './customHeaderPlugin.css'

const customHeaderPlugin: Plugin = (editor) => {
  // Setup save button
  const cleanup = setupSaveButton(editor)
  
  // Register commands
  registerSaveCommand(editor)

  // Clean up function
  editor.on('destroy', cleanup)
}

export default customHeaderPlugin