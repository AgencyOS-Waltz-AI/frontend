// app/builderV2/_components/utils/editorConfig.ts
import { Editor } from 'grapesjs';
import { getPresetNewsLetter } from '../blocks/basic/getPresetNewsLetter';
import customFormPlugin from '../blocks/forms';
import wrappedGJSForms from '../blocks/forms/wrappedGJSForms';
import plugin from 'grapesjs-tailwind';
import { registerAllBlocks } from '../blocks';
import { addCustomStyles } from './customStyles';
import { loadEditorContent } from './editorSave';
import { PageData } from '../types';
import { StripeButtonPlugin } from '../blocks/stripe';
import buildFetchTagsCallback from './createFetchTagsCallback';
import { WhoopGoBlockManager } from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/blocks/whoopgo';

/**
 * Initialize the GrapesJS editor with all plugins and configuration
 */
export async function initializeEditor(
  container: HTMLElement,
  landingPageId?: string,
  currentGeneratedPage?: string,
  fetchTagsCallback?: (query: string) => void,
  content?: string
): Promise<Editor> {
  const grapesjs = (await import('grapesjs')).default;

  /** load plugins AFTER GrapesJS */
  await Promise.all([
    import('grapesjs-preset-webpage'),
    import('grapesjs-preset-newsletter'),
    import('grapesjs-plugin-forms'),
    import('grapesjs-parser-postcss'),
    import('grapesjs-tailwind'),
    import('grapesjs-mjml'),
  ]);

  /* create the studio */
  const editor = grapesjs.init({
    container: container,
    height: '100vh',
    fromElement: false,
    plugins: [
      'gjs-preset-webpage',
      'gjs-preset-newsletter',
      'gjs-plugin-forms',
      'grapesjs-parser-postcss',
      'grapesjs-tailwind',
      'grapesjs-mjml',
      editor => getPresetNewsLetter(editor),
      editor => customFormPlugin(editor, fetchTagsCallback ? buildFetchTagsCallback([]) : buildFetchTagsCallback([])),
      editor => wrappedGJSForms(editor),
      editor => new StripeButtonPlugin(editor),
      editor => new WhoopGoBlockManager(editor),
      plugin,
    ],
    canvas: {
      styles: [
        'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css',
        'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css',
      ],
      scripts: [
        'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js',
      ],
    },
    storageManager: {
      id: `gjs-${landingPageId || 'default'}-${currentGeneratedPage || 'home'}`,
      autosave: false,
      autoload: true,
      type: 'local',
    },
  });

  addCustomStyles(editor);

  registerAllBlocks(editor);

  editor.on('component:create', comp => {
    const type = comp.get('type');
    if (type === 'row' || type === 'cell') {
      const uid = `${type}-${comp.cid}`;
      comp.addClass(uid);
      comp.getSelectors().forEach((sel: { getFullName(): string; set(key: string, value: number): void }) => {
        if (sel.getFullName() === `.gjs-${type}`) sel.set('private', 1);
      });
    }
  });

  editor.Panels.addButton('options', {
    id: 'open-blocks',
    className: 'fa fa-plus',
    command: 'open-blocks',
    attributes: { title: 'Add element' },
  });

  

  return editor;
}

/**
 * Load content into the editor from saved data or provided content
 */
export async function loadEditorData(
  editor: Editor, 
  existingPage?: PageData, 
  content?: string
) {
  if (existingPage?.pageId) {
    const loaded = await loadEditorContent(editor, existingPage.pageId);
    if (!loaded && content) {
      editor.setComponents(content, { clearStyles: true });
    }
  } else if (content) {
    editor.setComponents(content, { clearStyles: true });
  }
}