'use client';

import React, { useEffect, useRef } from 'react';
import grapesjs from 'grapesjs';
import 'grapesjs/dist/css/grapes.min.css';
import gjsPresetWebpage from 'grapesjs-preset-webpage';
import gjsForms from 'grapesjs-plugin-forms';
import gjsTailwind from 'grapesjs-tailwind';
import { initThemeSwitcher } from './themes/theme-switcher';

export default function GrapesEditorPage() {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!editorRef.current) return;

    const editor = grapesjs.init({
      container: editorRef.current,
      plugins: [gjsPresetWebpage, gjsForms, gjsTailwind],
      pluginsOpts: {
        'gjs-preset-webpage': {
          blocksBasicOpts: true,
          navbarOpts: true,
          countdownOpts: true,
        },
        [gjsTailwind]: {
          tailwindCss: 'https://cdn.tailwindcss.com'
        }
      },
      blockManager: {
        appendTo: '.blocks-container'
      },
      deviceManager: {
        devices: [
          { name: 'Desktop', width: '' },
          { name: 'Tablet', width: '768px' },
          { name: 'Mobile', width: '320px' }
        ]
      },
      canvas: {
        styles: ['https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css'],
        scripts: ['https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js']
      },
      height: '100vh',
      width: 'auto',
      storageManager: {
        type: 'local',
        autosave: true,
        autoload: true,
      },
      panels: {
        defaults: [
          {
            id: 'basic-actions',
            buttons: [
              { id: 'visibility', active: true, className: 'btn-toggle-borders', command: 'sw-visibility' },
              { id: 'undo', className: 'btn-undo', command: 'undo' },
              { id: 'redo', className: 'btn-redo', command: 'redo' },
              { id: 'export', className: 'btn-open-export', command: 'export-template' },
              { id: 'preview', className: 'btn-preview', command: 'preview' },
              { id: 'clear', className: 'btn-clear', command: 'core:canvas-clear' }
            ],
          },
          {
            id: 'device-manager',
            buttons: [
              { id: 'desktop', className: 'btn-desktop', command: 'set-device-desktop' },
              { id: 'tablet', className: 'btn-tablet', command: 'set-device-tablet' },
              { id: 'mobile', className: 'btn-mobile', command: 'set-device-mobile' }
            ],
          }
        ],
      },
    });

    initThemeSwitcher();

    editor.Commands.add('preview', { run: editor => editor.runCommand('core:preview') });
    editor.Commands.add('set-device-desktop', { run: editor => editor.setDevice('Desktop') });
    editor.Commands.add('set-device-tablet', { run: editor => editor.setDevice('Tablet') });
    editor.Commands.add('set-device-mobile', { run: editor => editor.setDevice('Mobile') });

    return () => editor.destroy();
  }, []);

  return (
    <div className="h-screen w-full flex flex-col">
    <div className="flex flex-1 overflow-hidden">
      <div className="blocks-container w-64 bg-gray-50 overflow-y-auto border-r h-full"></div>
      <div ref={editorRef} className="flex-1"></div>
    </div>
  </div>
  );
}