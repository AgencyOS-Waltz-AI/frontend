/**
 * Utility functions for creating tooltips in the GrapesJS editor
 */

import type { Editor } from 'grapesjs';

// Device commands - match the IDs used in the preset-newsletter package
export const cmdDeviceDesktop = 'set-device-desktop';
export const cmdDeviceTablet = 'set-device-tablet';
export const cmdDeviceMobile = 'set-device-mobile';

// Additional commands for other panels
export const cmdActivateOutline = 'sw-visibility';
export const cmdActivatePreview = 'preview';
export const cmdActivateFullscreen = 'fullscreen';
// export const cmdOpenImport = 'gjs-open-import-webpage';
export const cmdImport = 'gjs-open-import-template'; // From gjs-preset-webpage
export const cmdTglImages = 'gjs-toggle-images';
export const cmdClear = 'canvas-clear';
export const cmdToggleRulers = 'ruler-visibility'; // From RulersPlugin

// Views panel commands
export const cmdOpenStyleManager = 'open-sm';
export const cmdOpenTraits = 'open-tm';
export const cmdOpenLayers = 'open-layers';
export const cmdOpenBlocks = 'open-blocks';

// AI Button ID
export const AI_BUTTON_ID = 'ai-button';
// Settings Button ID
export const SETTINGS_BUTTON_ID = 'settings-button';

// Define tooltip alignment options
type Alignment = 'left' | 'center' | 'right';

/**
 * Creates a tooltip wrapper around SVG content
 * 
 * @param svgContent The SVG content to wrap
 * @param tooltipTitle The title to display in the tooltip
 * @param alignment The alignment of the tooltip ('left', 'center', 'right')
 * @param tooltipContent Optional additional content to display in the tooltip
 * @returns HTML string with the SVG wrapped in a tooltip container
 */
export const createTooltip = (
  svgContent: string,
  tooltipTitle: string,
  alignment: Alignment = 'left',
  tooltipContent?: string
): string => {
  let tooltipClass = '';
  let arrowClass = '';

  switch (alignment) {
    case 'center':
      tooltipClass = 'left-1/2 -translate-x-1/2';
      arrowClass = 'left-1/2 -translate-x-1/2';
      break;
    case 'right':
      tooltipClass = 'right-0';
      arrowClass = 'right-[18px]';
      break;
    case 'left':
    default:
      tooltipClass = 'left-0';
      arrowClass = 'left-[18px]';
      break;
  }

  return `
    <div class="relative group">
      ${svgContent}
      <div class="absolute top-[36px] ${tooltipClass} hidden group-hover:block bg-white p-4 rounded-xl shadow-lg z-[10000] min-w-[140px] text-center whitespace-nowrap">
        <div class="absolute -top-1.5 ${arrowClass} w-3 h-3 bg-white rotate-45 shadow-t-lg"></div>
        <div class="relative bg-white rounded-xl">
          <div class="text-[16px] font-semibold text-[#1a1a1a]">${tooltipTitle}</div>
          ${tooltipContent ? `
            <div class="h-[1px] bg-[#e5e5e5] my-2"></div>
            <div class="text-[14px] text-[#666]">${tooltipContent}</div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
};

/**
 * Creates device view button tooltips
 */
export const deviceButtonTooltips = {
  desktop: (svgContent: string) => createTooltip(svgContent, 'Desktop View', 'left'),
  tablet: (svgContent: string) => createTooltip(svgContent, 'Tablet View', 'left'),
  mobile: (svgContent: string) => createTooltip(svgContent, 'Mobile View', 'left')
};

/**
 * Creates panel option button tooltips
 */
export const panelButtonTooltips = {
  outline: (svgContent: string) => createTooltip(svgContent, 'Show Borders', 'center'),
  preview: (svgContent: string) => createTooltip(svgContent, 'Preview', 'center'),
  fullscreen: (svgContent: string) => createTooltip(svgContent, 'Fullscreen View', 'center'),
  rulers: (svgContent: string) => createTooltip(svgContent, 'Show/Hide Rulers', 'right'),
  code: (svgContent: string) => createTooltip(svgContent, 'View/Edit Code', 'right'),
  back: (svgContent: string) => createTooltip(svgContent, 'Back to Landing Pages', 'right')
};

/**
 * Creates view panel button tooltips
 */
export const viewButtonTooltips = {
  styleManager: (svgContent: string) => createTooltip(svgContent, 'Styles', 'center'),
  traits: (svgContent: string) => createTooltip(svgContent, 'Element Settings', 'center'),
  layers: (svgContent: string) => createTooltip(svgContent, 'Layers', 'center'),
  blocks: (svgContent: string) => createTooltip(svgContent, 'Add Elements', 'center'),
};

/**
 * Creates command button tooltips
 */
export const commandButtonTooltips = {
  import: (svgContent: string) => createTooltip(svgContent, 'Import Template', 'center'),
  hideImages: (svgContent: string) => createTooltip(svgContent, 'Hide/Show Images', 'center'),
  undo: (svgContent: string) => createTooltip(svgContent, 'Undo', 'center'),
  redo: (svgContent: string) => createTooltip(svgContent, 'Redo', 'center'),
  clear: (svgContent: string) => createTooltip(svgContent, 'Clear Canvas', 'center')
};

/**
 * Creates layer panel button tooltips
 */
// export const layerButtonTooltips = {
//   visibility: (svgContent: string) => createTooltip(svgContent, 'Hide/Show', 'left'),
//   lock: (svgContent: string) => createTooltip(svgContent, 'Lock/Unlock', 'left')
// };

/**
 * Apply tooltip to any button in the editor
 * @param editor The GrapesJS editor instance
 * @param panelId The panel ID containing the button
 * @param buttonId The button ID to apply tooltip to
 * @param tooltipText The text to display in the tooltip
 * @param alignment The alignment of the tooltip ('left', 'center', 'right')
 */
export const applyTooltipToButton = (
  editor: Editor,
  panelId: string,
  buttonId: string,
  tooltipText: string,
  alignment: Alignment = 'left'
): void => {
  const button = editor.Panels.getButton(panelId, buttonId);
  if (button) {
    const label = button.get('label');
    let svgContent: string;
    if (typeof label === 'string') {
      svgContent = label;
    } else if (label instanceof HTMLElement) {
      svgContent = label.outerHTML;
    } else {
      console.warn(`Unexpected label type for button ${buttonId}`);
      return;
    }
    const tooltipHtml = createTooltip(svgContent, tooltipText, alignment);
    button.set('label', tooltipHtml);

    // Remove the default title attribute from the button element
    setTimeout(() => {
      const viewButtons = document.querySelectorAll('.gjs-pn-views .gjs-pn-btn');
      viewButtons.forEach(button => {
        button.removeAttribute('title');
      });
      const optionButtons = document.querySelectorAll('.gjs-pn-options .gjs-pn-btn');
      optionButtons.forEach(button => button.removeAttribute('title'));
    }, 100); // Delay to ensure DOM is fully rendered

    // Better solution but didn't work: Remove the default title attribute from the button element
    // setTimeout(() => {
    //   const buttonEl = document.querySelector(`.gjs-pn-${panelId} .gjs-pn-btn[id="${buttonId}"]`) ||
    //                   document.querySelector(`.gjs-pn-${panelId} .gjs-pn-btn[title="${button.get('attributes')?.title}"]`);
    //   if (buttonEl) {
    //     buttonEl.removeAttribute('title');
    //   } else {
    //     console.warn(`Button element for ${buttonId} not found in DOM`);
    //   }
    // }, 50); // Small delay to ensure DOM is updated
  }
};

// /**
//  * Apply tooltips by checking all buttons for specific SVG paths
//  * This works even when button IDs are unknown
//  * @param editor The GrapesJS editor instance
//  */
// export const applyTooltipsBySVGPath = (editor: any): void => {
//   setTimeout(() => {
//     const buttons = document.querySelectorAll('.gjs-pn-btn');
//     buttons.forEach(button => {
//       const buttonHtml = button.innerHTML;
//       if (buttonHtml.includes('class="relative group"')) {
//         return;
//       }
//       if (buttonHtml.includes('M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z')) {
//         button.innerHTML = createTooltip(buttonHtml, 'Import Template', 'center');
//       }
//     });
//   }, 300);
// };

/**
 * Apply tooltips to layer panel eye icons (visibility toggle)
 */
export const applyLayerPanelTooltips = (): void => {
  const eyeIcons = document.querySelectorAll('.gjs-layer-vis');
  eyeIcons.forEach(icon => {
    // Ensure the icon is an HTMLElement and hasn't already been wrapped
    if (icon instanceof HTMLElement && !icon.closest('.relative.group')) {
      // Create a wrapper div for the tooltip
      const wrapper = document.createElement('div');
      wrapper.className = 'relative group';

      // Generate the tooltip HTML (without embedding the icon's HTML)
      const tooltipHtml = `
        <div class="absolute top-[36px] left-0 hidden group-hover:block bg-white p-4 rounded-xl shadow-lg z-[10000] min-w-[140px] text-center whitespace-nowrap">
          <div class="absolute -top-1.5 left-[18px] w-3 h-3 bg-white rotate-45 shadow-t-lg"></div>
          <div class="relative bg-white rounded-xl">
            <div class="text-[16px] font-semibold text-[#1a1a1a]">Hide/Show</div>
          </div>
        </div>
      `;

      // Move the original icon into the wrapper
      icon.parentElement?.insertBefore(wrapper, icon);
      wrapper.appendChild(icon);

      // Append the tooltip HTML to the wrapper
      wrapper.insertAdjacentHTML('beforeend', tooltipHtml);
    }
  });
};

/**
 * Apply tooltip to Style Manager's "+" button for adding new classes
 */
export const applyStyleManagerAddClassTooltip = (): void => {
  const addButton = document.getElementById('gjs-clm-add-tag');
  if (addButton instanceof HTMLElement && !addButton.closest('.relative.group')) {
    // Instead of wrapping the button, create a tooltip that appears on hover
    // by attaching event listeners directly
    
    // Create tooltip element
    const tooltip = document.createElement('div');
    tooltip.className = 'absolute top-[36px] left-0 hidden bg-white p-4 rounded-xl shadow-lg z-[10000] min-w-[140px] text-center whitespace-nowrap';
    tooltip.innerHTML = `
      <div class="absolute -top-1.5 left-[18px] w-3 h-3 bg-white rotate-45 shadow-t-lg"></div>
      <div class="relative bg-white rounded-xl">
        <div class="text-[16px] font-semibold text-[#1a1a1a]">Add New Class</div>
      </div>
    `;
    
    // Position the tooltip container next to the button without affecting its layout
    addButton.style.position = 'relative'; // Make button a positioning context
    
    // Append the tooltip directly to the button
    addButton.appendChild(tooltip);
    
    // Show/hide tooltip on hover using event listeners instead of CSS classes
    addButton.addEventListener('mouseenter', () => {
      tooltip.classList.remove('hidden');
    });
    
    addButton.addEventListener('mouseleave', () => {
      tooltip.classList.add('hidden');
    });
  }
};

/**
 * Apply tooltips to all buttons using their command IDs
 * @param editor The GrapesJS editor instance
 */
export const applyAllTooltips = (editor: Editor): void => {
  // Device buttons (left aligned)
  applyTooltipToButton(editor, 'devices-c', cmdDeviceDesktop, 'Desktop View', 'left');
  applyTooltipToButton(editor, 'devices-c', cmdDeviceTablet, 'Tablet View', 'left');
  applyTooltipToButton(editor, 'devices-c', cmdDeviceMobile, 'Mobile View', 'left');

  // Options panel (center aligned)
  applyTooltipToButton(editor, 'options', cmdActivateOutline, 'Show Borders', 'center');
  applyTooltipToButton(editor, 'options', cmdActivatePreview, 'Preview', 'center');
  applyTooltipToButton(editor, 'options', cmdActivateFullscreen, 'Fullscreen View', 'center');
  applyTooltipToButton(editor, 'options', cmdImport, 'Import Template', 'center');
  applyTooltipToButton(editor, 'options', cmdTglImages, 'Hide/Show Images', 'center');
  applyTooltipToButton(editor, 'options', 'undo', 'Undo', 'center');
  applyTooltipToButton(editor, 'options', 'redo', 'Redo', 'center');
  applyTooltipToButton(editor, 'options', cmdClear, 'Clear Canvas', 'center');

  // Views panel (center aligned)
  applyTooltipToButton(editor, 'views', cmdOpenStyleManager, 'Styles', 'center');
  applyTooltipToButton(editor, 'views', cmdOpenTraits, 'Element Settings', 'center');
  applyTooltipToButton(editor, 'views', cmdOpenLayers, 'Layers', 'center');
  applyTooltipToButton(editor, 'views', cmdOpenBlocks, 'Add Elements', 'center');

  // Right aligned buttons
  applyTooltipToButton(editor, 'options', cmdToggleRulers, 'Show/Hide Rulers', 'right');
  applyTooltipToButton(editor, 'options', 'toggle-rulers', 'Show/Hide Rulers', 'right');
  applyTooltipToButton(editor, 'options', 'code-button', 'View/Edit Code', 'right');
  applyTooltipToButton(editor, 'options', 'back-button', 'Back to Landing Pages', 'right');
  applyTooltipToButton(editor, 'views', AI_BUTTON_ID, 'Generate AI Content', 'right');
  applyTooltipToButton(editor, 'views', SETTINGS_BUTTON_ID, 'Forms Settings', 'right');
  applyTooltipToButton(editor, 'views', 'pages-btn', 'Pages', 'right');
  applyTooltipToButton(editor, 'views', 'publish-btn', 'Publish Site', 'right');

  // Other buttons (left aligned)
  applyTooltipToButton(editor, 'basic-actions', 'visibility', 'Toggle Borders', 'left');
  applyTooltipToButton(editor, 'basic-actions', 'export', 'Export Template', 'left');
  applyTooltipToButton(editor, 'basic-actions', 'show-json', 'Show JSON', 'left');

  // Apply tooltip to Style Manager's Add Class button
  applyStyleManagerAddClassTooltip();

  // Apply tooltips to layer panel eye icons immediately
  applyLayerPanelTooltips();

  // Apply tooltips by SVG path as a fallback
  // applyTooltipsBySVGPath(editor);

  // Set up MutationObserver for Style Manager panel
  const styleManagerPanel = document.querySelector('.gjs-sm-panel');
  if (styleManagerPanel) {
    const observer = new MutationObserver(() => {
      applyStyleManagerAddClassTooltip();
    });
    observer.observe(styleManagerPanel, { 
      childList: true, 
      subtree: true 
    });
  }

  // Set up MutationObserver for layers panel
  const layersPanel = document.querySelector('.gjs-pn-views-container');
  if (layersPanel) {
    const observer = new MutationObserver(() => {
      applyLayerPanelTooltips();
    });
    observer.observe(layersPanel, { 
      childList: true, 
      subtree: true 
    });
  }
};