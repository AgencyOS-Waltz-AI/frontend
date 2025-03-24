import type { Editor, Plugin, PluginOptions } from 'grapesjs'
import { setupSettingsButton } from './SettingsButton'
import './SettingsPlugin.css'

interface SettingsPluginOptions extends PluginOptions {
  onSelectionChange: (values: string[]) => void
  fetchTags: () => Promise<{ value: string; label: string }[]>
}

const SettingsPlugin: Plugin<SettingsPluginOptions> = (
  editor: Editor,
  opts: SettingsPluginOptions
): void => {
  const { onSelectionChange, fetchTags } = opts

  const cleanup: () => void = setupSettingsButton(
    editor,
    onSelectionChange,
    fetchTags
  )

  editor.on('destroy', cleanup)
}

export default SettingsPlugin
