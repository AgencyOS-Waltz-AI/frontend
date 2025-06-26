import type { Editor } from 'grapesjs';
import { GrapesProjectData } from '../types/grapes';

/**
 * Exported helper that returns the full (HTML + CSS + assets) snapshot
 * exactly as the old inline version did.
 */
export const getCompleteProjectData = (
  editor: Editor,
): GrapesProjectData | null => {
  if (!editor) return null;

  const base = editor.getProjectData();

  return {
    ...base,
    css: editor.getCss({
      avoidProtected: true,
      keepUnusedStyles: false,
      clearStyles: true,
    }),
    html: editor.getHtml({ cleanId: true }),
  };
};
