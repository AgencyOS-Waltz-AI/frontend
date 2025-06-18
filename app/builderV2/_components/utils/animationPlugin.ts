/* eslint-disable @typescript-eslint/no-explicit-any */
export default (editor: any) => {
    // Add more animation options to the style manager
    editor.StyleManager.addProperty('extra', {
      name: 'Animation',
      property: 'animation',
      type: 'select',
      defaults: 'none',
      list: [
        { value: 'none', name: 'None' },
        // Basic animations
        { value: 'fadeIn 1s', name: 'Fade In' },
        { value: 'fadeOut 1s', name: 'Fade Out' },
        // Slide animations
        { value: 'slideInLeft 1s', name: 'Slide Left' },
        { value: 'slideInRight 1s', name: 'Slide Right' },
        { value: 'slideInUp 1s', name: 'Slide Up' },
        { value: 'slideInDown 1s', name: 'Slide Down' },
        // Bounce animations
        { value: 'bounceIn 1s', name: 'Bounce In' },
        { value: 'bounceInLeft 1s', name: 'Bounce Left' },
        { value: 'bounceInRight 1s', name: 'Bounce Right' },
        // Zoom animations
        { value: 'zoomIn 1s', name: 'Zoom In' },
        { value: 'zoomOut 1s', name: 'Zoom Out' },
        // Attention seekers
        { value: 'pulse 1s', name: 'Pulse' },
        { value: 'shake 1s', name: 'Shake' },
        { value: 'rubberBand 1s', name: 'Rubber Band' },
        { value: 'swing 1s', name: 'Swing' },
        { value: 'tada 1s', name: 'Tada' },
        // Flippers
        { value: 'flip 1s', name: 'Flip' },
        { value: 'flipInX 1s', name: 'Flip X' },
        { value: 'flipInY 1s', name: 'Flip Y' },
        // Add more animations as needed
      ]
    });
    
    // Add transition property
    editor.StyleManager.addProperty('extra', {
      name: 'Transition',
      property: 'transition',
      type: 'select',
      defaults: 'none',
      list: [
        { value: 'none', name: 'None' },
        { value: 'all 0.3s ease', name: 'Smooth (0.3s)' },
        { value: 'all 0.5s ease', name: 'Medium (0.5s)' },
        { value: 'all 1s ease', name: 'Slow (1s)' },
        { value: 'transform 0.3s ease', name: 'Transform Only' },
        { value: 'opacity 0.3s ease', name: 'Fade Only' },
      ]
    });
    
    // Handle component operations to preserve animations
    editor.on('component:add component:update', (component: any) => {
      const styles = component.getStyle();
      const hasAnimationStyles = styles && (
        styles.animation || 
        styles.transition ||
        styles.transform ||
        styles['animation-duration'] || 
        styles['animation-delay'] ||
        styles['animation-iteration-count'] ||
        styles['animation-direction']
      );
      
      if (hasAnimationStyles) {
        // Preserve all animation-related styles
        Object.keys(styles).forEach(key => {
          if (key.includes('animation') || key.includes('transition') || key === 'transform') {
            component.set(key, styles[key]);
          }
        });
      }
      
      // Check for data attributes related to animations
      const attributes = component.getAttributes();
      const animationDataAttrs = Object.keys(attributes).filter(attr => 
        attr.startsWith('data-aos') || 
        attr.startsWith('data-animate') || 
        attr.startsWith('data-swiper')
      );
      
      if (animationDataAttrs.length > 0) {
        // Make sure these attributes are preserved
        animationDataAttrs.forEach(attr => {
          component.addAttributes({ [attr]: attributes[attr] });
        });
      }
    });
    
    // Add support for handling carousel initialization
    editor.on('component:selected', (component: any) => {
      const classes = component.getClasses();
      
      // Check if this is a carousel component
      if (classes.includes('swiper') || classes.includes('carousel')) {
        // You could add special UI controls here for carousel editing
        console.log('Carousel component selected:', component);
      }
    });
  };