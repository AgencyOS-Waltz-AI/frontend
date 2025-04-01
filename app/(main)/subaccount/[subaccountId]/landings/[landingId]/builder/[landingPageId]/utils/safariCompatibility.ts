/**
 * Utility functions to ensure SVG icons and buttons render correctly in Safari
 */

/**
 * Add CSS styles to fix Safari-specific issues with SVG rendering in buttons
 * This adds CSS rules that ensure SVG elements in panel buttons have proper dimensions
 */
export function addSafariCompatibilityStyles() {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    /* Safari compatibility fix for panel buttons */
    .gjs-pn-btn svg {
      width: 22px !important;
      height: 22px !important;
    }
    
    .gjs-pn-btn {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      position: relative !important;
    }
  `;
  document.head.appendChild(styleEl);
}

/**
 * Fix SVG icons in Safari by ensuring they have proper attributes
 * This adds proper xmlns attributes and explicit fill colors
 */
export function fixSafariSVGIcons() {
  // Give DOM time to render buttons
  setTimeout(() => {
    // Find all SVG elements in buttons
    const svgElements = document.querySelectorAll('.gjs-pn-btn svg');
    
    svgElements.forEach(svg => {
      // Add required xmlns attribute
      if (!svg.hasAttribute('xmlns')) {
        svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      }
      
      // Set explicit fill on SVG element
      if (svg.getAttribute('fill') !== 'currentColor' || !svg.hasAttribute('fill')) {
        svg.setAttribute('fill', 'currentColor');
      }
      
      // Fix all paths inside the SVG
      const paths = svg.querySelectorAll('path');
      paths.forEach(path => {
        if (path.getAttribute('fill') !== 'currentColor' || !path.hasAttribute('fill')) {
          path.setAttribute('fill', 'currentColor');
        }
      });
    });
  }, 250); // Give enough time for buttons to render
}

/**
 * Fix drag and drop for blocks in Safari by enhancing draggability and drop handling
 * Ensures blocks can be dragged and dropped onto the canvas iframe in Safari
 */
// export function fixSafariDragDrop(editor: any) {
//   if (!editor) return;

//   // Only apply in Safari
//   const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
//   if (!isSafari) return;

//   // Add Safari-specific CSS to enhance drag behavior
//   const styleEl = document.createElement('style');
//   styleEl.innerHTML = `
//     .gjs-block {
//       cursor: grab !important;
//       -webkit-user-drag: element !important;
//       user-select: none !important;
//       touch-action: none !important; /* Prevent touch interference */
//     }
//     .gjs-block-category {
//       pointer-events: auto !important; /* Ensure categories don’t block events */
//     }
//     iframe#gjs {
//       pointer-events: auto !important; /* Ensure iframe accepts events */
//     }
//   `;
//   document.head.appendChild(styleEl);

//   // Function to configure blocks for dragging
//   const makeBlocksDraggable = () => {
//     const blocks = document.querySelectorAll('.gjs-block');
//     blocks.forEach((block) => {
//       // Ensure block is draggable
//       block.setAttribute('draggable', 'true');

//       // Remove any existing dragstart listeners to avoid conflicts
//       const newBlock = block.cloneNode(true) as HTMLElement;
//       block.parentNode?.replaceChild(newBlock, block);

//       // Add dragstart handler
//       newBlock.addEventListener('dragstart', (e: DragEvent) => {
//         if (e.dataTransfer) {
//           // Set minimal data required for GrapesJS to recognize the drag
//           e.dataTransfer.setData('text/plain', 'block');
//           const blockId = newBlock.getAttribute('data-block-id') || 'default';
//           e.dataTransfer.setData('application/grapesjs-block', blockId);
//           // Ensure effect is allowed
//           e.dataTransfer.effectAllowed = 'move';
//         }
//       });
//     });
//     console.log(`Safari fix: Made ${blocks.length} blocks draggable`);
//   };

//   // Configure the canvas iframe to accept drops
//   const configureCanvasDrop = () => {
//     const canvasFrame = editor.Canvas.getFrameEl();
//     if (canvasFrame && canvasFrame.contentDocument) {
//       const frameDoc = canvasFrame.contentDocument;

//       // Prevent default dragover behavior to allow dropping
//       frameDoc.addEventListener('dragover', (e: DragEvent) => {
//         e.preventDefault();
//         if (e.dataTransfer) {
//           e.dataTransfer.dropEffect = 'move';
//         }
//       }, false);

//       // Handle drop event (let GrapesJS handle the actual drop logic)
//       frameDoc.addEventListener('drop', (e: DragEvent) => {
//         e.preventDefault();
//         // Optional: Log drop data for debugging
//         console.log('Safari drop data:', e.dataTransfer?.getData('application/grapesjs-block'));
//       }, false);
//     }
//   };

//   // Apply fixes after editor loads
//   editor.on('load', () => {
//     // Initial setup with a delay to ensure DOM is ready
//     setTimeout(() => {
//       makeBlocksDraggable();
//       configureCanvasDrop();

//       // Monitor for new blocks
//       const blocksObserver = new MutationObserver(() => {
//         makeBlocksDraggable();
//       });
//       const blockPanel = document.querySelector('.gjs-blocks-cs');
//       if (blockPanel) {
//         blocksObserver.observe(blockPanel, {
//           childList: true,
//           subtree: true,
//         });
//       }
//     }, 500); // Adjust delay if needed
//   });

//   // Reapply fixes when blocks are re-rendered
//   editor.on('block:render', () => {
//     makeBlocksDraggable();
//   });
// }