import { Editor } from 'grapesjs';
import Ruler, { RulerConfig } from './ruler';
import './styles.css';

// type DragMode = 'translate' | 'absolute';

// Define the GuideData interface for guides
interface GuideData {
  posX: number;
  posY: number;
  dimension: number;
}

// Extend the Editor interface to include Rulers property
declare module 'grapesjs' {
  interface Editor {
    Rulers?: Ruler;
  }
}

interface RulerOptions {
  // dragMode?: DragMode;
  rulerHeight?: number;
  canvasZoom?: number;
  rulerOpts?: Partial<RulerConfig>;
}

// Assign the arrow function to a variable before exporting
const plugin = (editor: Editor, opts: RulerOptions = {}) => {
  const options = {
    ...{
      // dragMode: 'absolute',
      rulerHeight: 15,
      canvasZoom: 94,
      rulerOpts: {},
    },
    ...opts,
  };

  const cm = editor.Commands;
  const rulH = options.rulerHeight;
  // const defaultDragMode = editor.getConfig('dragMode') || 'translate';
  let zoom = options.canvasZoom;
  let scale = 100 / zoom;
  let rulers: Ruler | undefined;

  cm.add('ruler-visibility', {
    run(editor: Editor) {
      if (!rulers) {
        rulers = new Ruler({
          container: editor.Canvas.getCanvasView().el,
          canvas: editor.Canvas.getFrameEl(),
          rulerHeight: rulH,
          strokeStyle: 'white',
          fillStyle: 'white',
          cornerIcon: '<svg width="12" height="12" viewBox="0 0 24 24"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>',
          ...options.rulerOpts,
        });
        editor.on('canvasScroll frame:scroll change:canvasOffset', () => {
          setOffset();
        });
      }
      // Remove 'as any' since rulers is of type Ruler
      editor.Rulers = rulers;
      rulers.api.toggleRulerVisibility(true);
      editor.Canvas.setZoom(zoom);
      // editor.setDragMode(options.dragMode as DragMode);
      setOffset();
      rulers.api.setScale(scale);
    },
    stop(editor: Editor) {
      if (rulers) {
        rulers.api.toggleRulerVisibility(false);
      }
      editor.Canvas.setZoom(100);
      // editor.setDragMode(defaultDragMode);
    },
  });

  const setOffset = () => {
    const { top, left } = editor.Canvas.getOffset();
    const scrollX = editor.Canvas.getBody().scrollLeft;
    const scrollY = editor.Canvas.getBody().scrollTop;
    if (rulers) {
      rulers.api.setPos({
        x: left - rulH - scrollX / scale,
        y: top - rulH - scrollY / scale,
      });
      rulers.api.setScroll({
        x: scrollX,
        y: scrollY,
      });
    }
  };

  cm.add('guides-visibility', {
    run() {
      if (rulers) {
        rulers.api.toggleGuideVisibility(true);
      }
    },
    stop() {
      if (rulers) {
        rulers.api.toggleGuideVisibility(false);
      }
    },
  });

  cm.add('get-rulers', () => rulers);

  cm.add('get-rulers-constructor', () => Ruler);

  cm.add('clear-guides', () => {
    if (rulers) {
      rulers.api.clearGuides();
    }
  });

  cm.add('get-guides', () => {
    if (rulers) {
      return rulers.api.getGuides();
    }
    return 0;
  });

  // Remove unused 'sender' and specify type for guides
  cm.add('set-guides', (editor: Editor, options: { guides?: GuideData[] } = {}) => {
    if (rulers && options.guides) {
      rulers.api.setGuides(options.guides);
    }
  });

  // Remove unused 'sender'
  cm.add('set-zoom', (editor: Editor, options: { zoom?: number } = {}) => {
    if (options.zoom !== undefined) {
      zoom = options.zoom;
      scale = 100 / zoom;
      editor.Canvas.setZoom(zoom);
      setOffset();
      if (rulers) {
        rulers.api.setScale(scale);
      }
    }
  });

  cm.add('destroy-ruler', () => {
    if (rulers) {
      rulers.api.destroy();
    }
  });

  editor.Panels.addButton('options', {
    id: 'toggle-rulers',
    className: 'gjs-pn-btn',
    command: 'ruler-visibility',
    // active: true, // Set it in the on load in grapeseditor to load builder first
    togglable: true,
    attributes: { title: 'Toggle Rulers' },
    label: `<svg style="display: block; max-width: 22px" viewBox="0 0 24 24"><path fill="currentColor" d="M1.39,18.36L3.16,16.6L4.58,18L5.64,16.95L4.22,15.54L5.64,14.12L8.11,16.6L9.17,15.54L6.7,13.06L8.11,11.65L9.53,13.06L10.59,12L9.17,10.59L10.59,9.17L13.06,11.65L14.12,10.59L11.65,8.11L13.06,6.7L14.47,8.11L15.54,7.05L14.12,5.64L15.54,4.22L18,6.7L19.07,5.64L16.6,3.16L18.36,1.39L22.61,5.64L5.64,22.61L1.39,18.36Z"/></svg>`,
  });

  // Run the command after the editor is fully loaded
  // editor.on('load', () => {
  //   editor.runCommand('ruler-visibility');
  // });
};

export default plugin;

// In grapeseditor.tsx on load it it will be toggle between dragmodes buttton add:
//For RulersPlugin to set drag mode to absolute when rulers are visible and translate when rulers are hidden - no need, rulers enabled by default
// editorRef.current.on('run:ruler-visibility', () => {
//   editorRef.current?.setDragMode('absolute')
// })

// editorRef.current.on('stop:ruler-visibility', () => {
//   editorRef.current?.setDragMode('translate')
// })