import type { Editor } from 'grapesjs';

/**
 * Plugin to sanitize pasted content in the GrapesJS editor
 * Removes all formatting, styles, and converts links to plain text
 */
export default function PasteSanitizerPlugin(editor: Editor) {
  // Function to strip all HTML tags and return plain text
  const stripHtml = (html: string): string => {
    // Create a temporary div
    const tempDiv = document.createElement('div');
    // Set the HTML content
    tempDiv.innerHTML = html;
    // Return the text content only (strips all HTML)
    return tempDiv.textContent || tempDiv.innerText || '';
  };

  // Listen to paste events in the editor
  editor.on('load', () => {
    // Get the root document
    const canvas = editor.Canvas;
    const frameEl = canvas.getFrameEl();
    
    if (frameEl) {
      const doc = frameEl.contentDocument;
      
      if (doc) {
        // Add a paste event listener to the document
        doc.addEventListener('paste', (e) => {
          // Check if the current focused element is editable
          const activeComponent = editor.getSelected();
          
          // Only sanitize paste for text and heading components
          if (activeComponent && 
             (activeComponent.get('type') === 'text' || 
              activeComponent.get('type') === 'heading')) {
            
            e.preventDefault(); // Prevent the default paste
            e.stopPropagation();
            
            // Get the plain text from clipboard
            const clipboardData = e.clipboardData;
            let text = '';
            
            if (clipboardData) {
              // Try to get plain text first
              text = clipboardData.getData('text/plain');
            }
            
            // Get the selection, range and insert the plain text
            const selection = doc.getSelection();
            if (selection && selection.rangeCount > 0) {
              const range = selection.getRangeAt(0);
              range.deleteContents();
              
              // Create a text node with the sanitized content
              const textNode = doc.createTextNode(text);
              range.insertNode(textNode);
              
              // Update the selection
              range.setStartAfter(textNode);
              range.setEndAfter(textNode);
              selection.removeAllRanges();
              selection.addRange(range);
              
              // Trigger model update
              editor.trigger('component:update', activeComponent);
            }
          }
        }, true);
      }
    }
  });
  
  // The component:selected hook is currently not needed as we're handling paste
  // events at the document level instead of at the component level
  /*
  editor.on('component:selected', (component) => {
    if (!component) return;
    
    // Get component element
    const el = component.getEl();
    if (!el) return;
    
    // Only handle text and heading components
    if (component.get('type') === 'text' || component.get('type') === 'heading') {
      // We don't need to add listeners here since we've added it to the document
      // This hook is useful for any component-specific customization
    }
  });
  */
}