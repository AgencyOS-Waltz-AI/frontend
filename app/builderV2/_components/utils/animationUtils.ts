/* eslint-disable @typescript-eslint/no-explicit-any */
import { Editor } from 'grapesjs';

declare module 'grapesjs' {
  interface Window {
    AOS: { init(): void };
    Swiper: any;
    dispatchEvent(event: Event): boolean;
  }
}

/**
 * Processes animations and interactive elements in the editor content
 */

export function processAnimationsAndInteractions(editor: Editor, content: string) {
  const frameDoc = editor.Canvas.getDocument();
  const frameWin = editor.Canvas.getWindow();
  
  if (!frameDoc) return;
  
  // Extract all animation-related styles
  const cssExtractors = [
    { pattern: /@keyframes\s+([^{]+)\s*{([^}]*)}/g, type: 'keyframes' },
    { pattern: /\.([^{]+)\s*{\s*animation\s*:([^}]*)}/g, type: 'animations' },
    { pattern: /\.([^{]+)\s*{\s*transition\s*:([^}]*)}/g, type: 'transitions' },
    { pattern: /\.([^{]+)\s*{\s*transform\s*:([^}]*)}/g, type: 'transforms' },
    // Capture any CSS block that contains animation properties
    { pattern: /\.([^{]+)\s*{[^}]*animation[^}]*}/g, type: 'animation-properties' },
    // Capture any CSS block that contains transition properties
    { pattern: /\.([^{]+)\s*{[^}]*transition[^}]*}/g, type: 'transition-properties' }
  ];
  
  const styleEl = frameDoc.createElement('style');
  let addedStyles = false;
  
  cssExtractors.forEach(extractor => {
    let match;
    while ((match = extractor.pattern.exec(content)) !== null) {
      styleEl.textContent += match[0];
      addedStyles = true;
    }
  });
  
  if (addedStyles) {
    // Remove any existing animation styles to prevent duplicates
    const existingStyles = frameDoc.querySelectorAll('style[data-animation-styles]');
    existingStyles.forEach(el => el.remove());
    
    // Add our new styles
    styleEl.setAttribute('data-animation-styles', 'true');
    frameDoc.head.appendChild(styleEl);
  }
  
  // Initialize interactive elements
  setTimeout(() => {
    initializeInteractiveElements(editor);
  }, 300);
}

/**
 * Initialize interactive elements like carousels and animations
 */
export function initializeInteractiveElements(editor: Editor) {
  const frameWin = editor.Canvas.getWindow();
  const frameDoc = editor.Canvas.getDocument();
  
  if (!frameWin || !frameDoc) return;
  
  // Initialize animation libraries if they're available
  if (frameWin.AOS) {
    frameWin.AOS.init();
  }
  
  // Initialize Swiper carousels
  if (frameWin.Swiper) {
    const swiperElements = frameDoc.querySelectorAll('.swiper:not(.swiper-initialized)');
    swiperElements.forEach(element => {
      try {
        // Get any custom options from data attributes
        const dataOptions: Record<string, any> = {};
            Array.from(element.attributes)
              .filter(attr => attr.name.startsWith('data-swiper-'))
              .forEach(attr => {
                const option = attr.name.replace('data-swiper-', '');
                let value: string | boolean | number = attr.value;
                
                // Parse boolean and numeric values
                if (value === 'true') value = true;
                else if (value === 'false') value = false;
                else if (!isNaN(Number(value))) value = Number(value);
                
                dataOptions[option] = value;
              });
          
        // Initialize with base options and data attributes
        new frameWin.Swiper(element as HTMLElement, {
          observer: true,
          observeParents: true,
          ...dataOptions
        });
      } catch (e) {
        console.warn('Swiper init error:', e);
      }
    });
  }
  
  // Ensure CSS animations are visible in the editor
  const animatedElements = frameDoc.querySelectorAll('[class*="animate-"], [class*="animation-"]');
  animatedElements.forEach(el => {
    // Force repaint to trigger animations
    (el as HTMLElement).style.animationPlayState = 'running';
  });
  
  // Trigger a resize event to ensure elements are properly sized
  const resizeEvent = frameDoc.createEvent('HTMLEvents');
  resizeEvent.initEvent('resize', true, false);
  frameWin.dispatchEvent(resizeEvent);
}

/**
 * Handle scroll-based animations in the editor
 */
export function handleScrollAnimations(editor: Editor) {
  const frameDoc = editor.Canvas.getDocument();
  const frameWin = editor.Canvas.getWindow();
  
  if (!frameDoc || !frameWin) return;
  
  // Find elements that might be hidden due to scroll animations
  const hiddenSections = Array.from(frameDoc.querySelectorAll('section, [data-aos], .animate__animated'))
    .filter(el => {
      const style = getComputedStyle(el);
      return parseFloat(style.opacity) === 0 || 
             style.transform.includes('translate') || 
             style.visibility === 'hidden';
    });
  
  if (hiddenSections.length > 0) {
    // Create a style element to make these visible in the editor
    const styleEl = frameDoc.createElement('style');
    styleEl.innerHTML = `
      section, [data-aos], .animate__animated {
        opacity: 1 !important;
        transform: none !important;
        visibility: visible !important;
      }
      .visible {
        opacity: 1 !important;
        transform: none !important;
      }
    `;
    frameDoc.head.appendChild(styleEl);
    
    // Add visible class to sections (common pattern in scroll animations)
    hiddenSections.forEach(section => {
      section.classList.add('visible');
    });
    
    // Simulate IntersectionObserver behavior by injecting a script
    const script = frameDoc.createElement('script');
    script.innerHTML = `
      // Make all sections visible in the editor
      document.querySelectorAll('section, [data-aos], .animate__animated').forEach(el => {
        el.classList.add('visible');
        el.style.opacity = '1';
        el.style.transform = 'none';
        el.style.visibility = 'visible';
      });
      
      // Override IntersectionObserver to make elements visible immediately in the editor
      if (window.IntersectionObserver) {
        const originalIntersectionObserver = window.IntersectionObserver;
        window.IntersectionObserver = function(callback, options) {
          return new originalIntersectionObserver((entries) => {
            // Force all entries to be intersecting in the editor
            entries.forEach(entry => {
              entry.isIntersecting = true;
              if (entry.target) {
                entry.target.classList.add('visible');
              }
            });
            callback(entries);
          }, options);
        };
      }
    `;
    frameDoc.body.appendChild(script);
  }
}

/**
 * Import content into the editor while preserving animations
 */
export function importContentWithAnimations(editor: Editor, content: string) {
  // Set the components with clearStyles: false to preserve inline styles
  editor.setComponents(content, { clearStyles: false });
  
  // Process animations and initialize interactive elements
  processAnimationsAndInteractions(editor, content);
  
  // Handle scroll-based animations specifically
  setTimeout(() => {
    handleScrollAnimations(editor);
  }, 300);
}

/**
 * Add animation-related commands to the editor
 */
export function setupAnimationCommands(editor: Editor) {
  // Intercept HTML parsing to process animations
  editor.Commands.add('gjs-parse-html', {
    run(editor, sender, options = {}) {
      const command = editor.Commands.get('gjs-parse-html');
      const original = command?.run;
      
      // Intercept the original run and add our custom logic only if command exists
      if (original) {
        const result = original(editor, sender, options);
        
        // After the HTML is parsed, process animations
        setTimeout(() => {
          const content = editor.getHtml() + '<style>' + editor.getCss() + '</style>';
          processAnimationsAndInteractions(editor, content);
        }, 100);
        
        return result;
      }
      
      return null;
    }
  });

  // Add command for when template import is completed
  editor.Commands.add('tlb-import', {
    run(editor, sender, options = {}) {
      const command = editor.Commands.get('tlb-import');
      const original = command?.run;
      
      // Run the original command if it exists
      if (original) {
        const result = original(editor, sender, options);

        setTimeout(() => {
          const importBtn = document.querySelector('.gjs-btn-import') as HTMLElement;
          if (importBtn) {
            const originalOnClick = importBtn.onclick;
            importBtn.onclick = function(e) {
              // Call the original click handler
              if (originalOnClick) originalOnClick.call(this, e);
              
              // After import is complete, find hidden sections and make them visible
              setTimeout(() => {
                const frameDoc = editor.Canvas.getDocument();
                if (frameDoc) {
                  // Process any section animations
                  frameDoc.querySelectorAll('section').forEach(section => {
                    section.classList.add('visible');
                  });
                  
                  // Add style to ensure sections are visible
                  const styleEl = frameDoc.createElement('style');
                  styleEl.innerHTML = `
                    section {
                      opacity: 1 !important;
                      transform: translateY(0) !important;
                      transition: none !important;
                    }
                  `;
                  frameDoc.head.appendChild(styleEl);
                }
              }, 500);
            };
          }
        }, 100);
        
        return result;
      }
      return null;
    }
  });
}

/**
 * Setup the editor to properly handle animations on load
 */
export function setupAnimationHandlers(editor: Editor, content?: string) {
  editor.on('load', () => {
    const frameDoc = editor.Canvas.getDocument();
    const frameWin = editor.Canvas.getWindow();
    
    if (frameDoc && content) {
      // Extract and add all animation-related styles
      const cssExtractors = [
        { pattern: /@keyframes\s+([^{]+)\s*{([^}]*)}/g, type: 'keyframes' },
        { pattern: /\.([^{]+)\s*{\s*animation\s*:([^}]*)}/g, type: 'animations' },
        { pattern: /\.([^{]+)\s*{\s*transition\s*:([^}]*)}/g, type: 'transitions' },
        { pattern: /\.([^{]+)\s*{\s*transform\s*:([^}]*)}/g, type: 'transforms' }
      ];
      
      const styleEl = frameDoc.createElement('style');
      let addedStyles = false;
      
      cssExtractors.forEach(extractor => {
        let match;
        while ((match = extractor.pattern.exec(content)) !== null) {
          styleEl.textContent += match[0];
          addedStyles = true;
        }
      });
      
      if (addedStyles) {
        frameDoc.head.appendChild(styleEl);
      }
      
      // Initialize animation libraries if they're available
      if (frameWin.AOS) {
        frameWin.AOS.init();
      }
      
      // Add a helper script to ensure CSS transitions and animations work
      const helperScript = frameDoc.createElement('script');
      helperScript.textContent = `
        // Force browser to recognize and apply transitions/animations
        document.body.style.display = 'none';
        setTimeout(() => document.body.style.display = '', 10);
        
        // Initialize any Swiper instances
        if (window.Swiper) {
          document.querySelectorAll('.swiper').forEach(element => {
            try {
              new Swiper(element, {
                observer: true,
                observeParents: true,
                // Get any custom options from data attributes
                ...Object.fromEntries(
                  Array.from(element.attributes)
                    .filter(attr => attr.name.startsWith('data-swiper-'))
                    .map(attr => [attr.name.replace('data-swiper-', ''), attr.value])
                )
              });
            } catch (e) {
              console.warn('Swiper init error:', e);
            }
          });
        }
      `;
      frameDoc.body.appendChild(helperScript);
      handleScrollAnimations(editor);
    }
  });
}

/**
 * Patch the editor's setComponents method to handle animations
 */
export function patchEditorSetComponents(editor: Editor) {
  const originalSetComponents = editor.setComponents;
  editor.setComponents = function(components, options = {}) {
    // Detect if we're importing a template with sections that use fade-in animations
    const hasFadeInSections = typeof components === 'string' && 
      components.includes('opacity: 0') && 
      components.includes('transform:') && 
      components.includes('section') &&
      components.includes('visible');
    
    // Call the original method
    const result = originalSetComponents.call(this, components, options);
    
    // After components are set, process animations
    setTimeout(() => {
      const content = typeof components === 'string' ? components : this.getHtml() + '<style>' + this.getCss() + '</style>';
      processAnimationsAndInteractions(this, content);
      
      // Special handling for templates with fade-in sections
      if (hasFadeInSections) {
        const frameDoc = this.Canvas.getDocument();
        if (frameDoc) {
          // Make all sections visible in the editor
          frameDoc.querySelectorAll('section').forEach(section => {
            section.classList.add('visible');
          });
          
          // Add inline style to ensure visibility
          const styleEl = frameDoc.createElement('style');
          styleEl.innerHTML = `
            section {
              opacity: 1 !important;
              transform: translateY(0) !important;
              transition: none !important;
            }
          `;
          frameDoc.head.appendChild(styleEl);
        }
      }
    }, 100);
    
    return result;
  };
}