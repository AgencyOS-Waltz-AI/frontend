import { Editor } from 'grapesjs';

// State variables
let currentMode = 'light';
let componentId = '';

// Create and manage loader
const showLoader = () => {
  const existingLoader = document.getElementById('theme-toggle-loader');
  if (existingLoader) return;
  
  const loader = document.createElement('div');
  loader.id = 'theme-toggle-loader';
  loader.innerHTML = `
    <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; 
                background: rgba(0,0,0,0.5); z-index: 9999; display: flex; 
                justify-content: center; align-items: center;">
      <div style="color: white; font-size: 20px; background: rgba(0,0,0,0.7); 
                  padding: 20px 40px; border-radius: 8px;">
        Switching theme...
      </div>
    </div>
  `;
  document.body.appendChild(loader);
};

const hideLoader = () => {
  const loader = document.getElementById('theme-toggle-loader');
  if (loader) loader.remove();
};

export const setupWindowEvents = (editor: Editor) => {
  const handleWindowEvent = (e: MessageEvent) => {
    if (e.origin === window.location.origin && e?.data?.componentId) {
      showLoader();

      // Clear existing components properly
      editor.Components.clear();
      editor.Styles.clear();

      const blockManager = editor.BlockManager;
      const blocks = editor.BlockManager.getAll();

      // Get the toggle button type from the data attribute
      const toggleType = e.data.toggleType;
      let targetTemplate;

      // Determine which template to switch to based on the toggle type
      if (toggleType === 'saas') {
        // Handle SaaS template toggle
        if (currentMode === 'light') {
          targetTemplate = 'simple-saas-templates-dark';
        } else {
          targetTemplate = 'simple-saas-templates';
        }
      } else if (toggleType === 'business') {
        // Handle Business template toggle
        if (currentMode === 'light') {
          targetTemplate = 'simple-template-dark';
        } else {
          targetTemplate = 'simple-template';
        }
      } else {
        // Fallback to detecting template based on blocks
        const saasBlock = blocks.find(
          b =>
            b.get('id') === 'simple-saas-templates' ||
            b.get('id') === 'simple-saas-templates-dark'
        );

        const simpleBlock = blocks.find(
          b =>
            b.get('id') === 'simple-template' ||
            b.get('id') === 'simple-template-dark'
        );

        if (saasBlock) {
          targetTemplate =
            currentMode === 'light'
              ? 'simple-saas-templates-dark'
              : 'simple-saas-templates';
        } else if (simpleBlock) {
          targetTemplate =
            currentMode === 'light' ? 'simple-template-dark' : 'simple-template';
        }
      }

      const block = blockManager.get(targetTemplate as string);
      if (block) {
        try {
          editor.addComponents(block.get('content'));
          componentId = block.get('id') || componentId;
          hideLoader();
        } catch (error) {
          hideLoader();
          console.error(
            `Error adding components from ${targetTemplate}:`,
            error
          );
        }
      } else {
        console.warn(`Template block '${targetTemplate}' not found`);
        hideLoader();
      }

      // Toggle mode after successful template change
      currentMode = currentMode === 'dark' ? 'light' : 'dark';
    }
  };

  // Return functions to add and remove event listener
  return {
    attach: () => window.addEventListener('message', handleWindowEvent),
    detach: () => window.removeEventListener('message', handleWindowEvent)
  };
};

// Add enhanced component definitions for theme toggles
export const addThemeToggleComponents = (editor: Editor) => {
  // SaaS theme toggle
  editor.DomComponents.addType('theme-toggle-saas', {
    isComponent: function (el) {
      if (el && typeof el === 'object' && 'getAttribute' in el) {
        return el.getAttribute('data-gjs-type') === 'theme-toggle-saas';
      }
      return false;
    },
    model: {
      defaults: {
        traits: [],
        script: function () {
          const toggleTheme = () => {
            // Visual feedback on button
            this.classList.add('loading');
            this.style.opacity = '0.7';
            this.style.cursor = 'wait';
            
            // Send message to parent
            window.parent.postMessage({
              componentId: this.getAttribute('id'),
              toggleType: 'saas'
            }, window.location.origin);
            
            // Reset button state after timeout (failsafe)
            setTimeout(() => {
              this.classList.remove('loading');
              this.style.opacity = '';
              this.style.cursor = '';
            }, 3000);
          };
          this.removeEventListener('click', toggleTheme);
          this.addEventListener('click', toggleTheme);
        }
      }
    }
  });

  // Business theme toggle
  editor.DomComponents.addType('theme-toggle-business', {
    isComponent: function (el) {
      if (el && typeof el === 'object' && 'getAttribute' in el) {
        return el.getAttribute('data-gjs-type') === 'theme-toggle-business';
      }
      return false;
    },
    model: {
      defaults: {
        traits: [],
        script: function () {
          const toggleTheme = () => {
            // Visual feedback on button
            this.classList.add('loading');
            this.style.opacity = '0.7';
            this.style.cursor = 'wait';
            
            // Send message to parent
            window.parent.postMessage({
              componentId: this.getAttribute('id'),
              toggleType: 'business'
            }, window.location.origin);
            
            // Reset button state after timeout (failsafe)
            setTimeout(() => {
              this.classList.remove('loading');
              this.style.opacity = '';
              this.style.cursor = '';
            }, 3000);
          };
          this.removeEventListener('click', toggleTheme);
          this.addEventListener('click', toggleTheme);
        }
      }
    }
  });
};