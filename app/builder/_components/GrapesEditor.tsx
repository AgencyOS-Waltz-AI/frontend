import React, { useEffect, useRef } from 'react';
import grapesjs from 'grapesjs';
import type { Editor } from 'grapesjs';
import 'grapesjs/dist/css/grapes.min.css';
import gjsPresetWebpage from 'grapesjs-preset-webpage';

type CustomButtonProps = {
  id: string;
  className: string;
  label: string;
  command: string;
  active?: boolean;
  context?: string;
}

type CustomPanelProps = {
  id: string;
  el: string;
  buttons: CustomButtonProps[];
}

interface GrapesEditorProps {
  html: string;
}

const GrapesEditor: React.FC<GrapesEditorProps> = ({ html }) => {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!editorRef.current) return;

    const editor = grapesjs.init({
      container: editorRef.current,
      plugins: [gjsPresetWebpage],
      pluginsOpts: {
        'gjs-preset-webpage': {
          modalImportTitle: 'Import Template',
          modalImportLabel: '<div style="margin-bottom: 10px; font-size: 13px;">Paste here your HTML/CSS and click Import</div>',
          modalImportContent: '',
          importViewerOptions: {},
          textCleanCanvas: 'Are you sure you want to clear the canvas?',
          showStylesOnChange: true,
          textGeneral: 'General',
          textLayout: 'Layout',
          textTypography: 'Typography',
          textDecorations: 'Decorations',
          textExtra: 'Extra',
        }
      },
      canvas: {
        styles: [
          'https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css'
        ],
        scripts: [
          'https://code.jquery.com/jquery-3.5.1.slim.min.js',
          'https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.bundle.min.js'
        ]
      },
      storageManager: false,
      height: '100vh',
      width: 'auto',
      panels: {
        defaults: [
          {
            id: 'basic-actions',
            el: '.panel__basic-actions',
            buttons: [
              {
                id: 'visibility',
                active: true,
                className: 'btn-toggle-borders',
                label: 'Borders',
                command: 'sw-visibility',
              },
              {
                id: 'export',
                className: 'btn-open-export',
                label: 'Export',
                command: 'export-template',
                context: 'export-template',
              },
              {
                id: 'show-json',
                className: 'btn-show-json',
                label: 'JSON',
                command: 'show-json',
              },
            ] as CustomButtonProps[],
          } as CustomPanelProps,
        ],
      },
    });

    editor.Commands.add('show-json', {
      run: (editor: Editor) => {
        editor.Modal.setTitle('Components JSON')
          .setContent(`<textarea style="width:100%; height: 250px;">
            ${JSON.stringify(editor.getComponents(), null, 2)}
          </textarea>`)
          .open();
      }
    });

    // Load the generated HTML into the editor
    editor.setComponents(html);

    return () => {
      editor.destroy();
    };
  }, [html]);

  return (
    <div 
      ref={editorRef} 
      style={{
        height: '100vh',
        width: '100%',
        border: '1px solid #ccc'
      }}
    />
  );
};

export default GrapesEditor; 