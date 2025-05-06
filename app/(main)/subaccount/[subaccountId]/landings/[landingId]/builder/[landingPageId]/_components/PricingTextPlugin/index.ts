// Import Editor type from grapesjs
import type { Editor } from 'grapesjs';

// Fix interface to avoid 'any' type errors
interface EditorComponent {
  get: (property: string) => unknown;
  set: (props: Record<string, unknown>) => void;
  closest: (selector: string) => unknown;
}

export default function PricingTextPlugin(editor: Editor) {
  // Make text elements in pricing blocks editable
  editor.on('component:selected', (component: EditorComponent) => {
    // Check if it's a paragraph element inside a pricing block
    if (component.get('tagName') === 'p') {
      const parentSection = component.closest('section') as { 
        view?: { el: { innerHTML: string } } 
      };
      if (parentSection?.view?.el?.innerHTML?.includes('pricing')) {
        component.set({
          editable: true,
          hoverable: true,
          selectable: true,
          draggable: false
        });
      }
    }
  });

  // Also modify how p elements are treated globally
  const textType = editor.DomComponents.getType('text');
  const textModel = textType?.model || {};

  editor.DomComponents.addType('text', {
    isComponent: (el: Element) => {
      // Make sure paragraphs are recognized as text components
      if (el.tagName && el.tagName.toLowerCase() === 'p') {
        return { type: 'text', tagName: 'p' };
      }
      // Fallback to default implementation
      return false;
    },
    model: {
      ...(textModel || {}),
      defaults: {
        ...(textModel.defaults || {}),
        editable: true
      }
    }
  });
}