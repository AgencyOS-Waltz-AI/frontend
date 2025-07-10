import { Editor } from 'grapesjs';

export default function imageUrlPlugin(editor: Editor) {
  // Wait for editor to be fully loaded
  editor.on('load', () => {
    
    // Force add the trait to the image component type
    const imageType = editor.DomComponents.getType('image');
    if (!imageType) {
      console.warn('Image component type not found');
      return;
    }
    
    const imageModel = imageType.model;
    if (!imageModel) {
      console.warn('Image model not found');
      return;
    }
    
    // Get existing traits
    const existingTraits = [...(imageModel.prototype.defaults.traits || [])];
    
    // Check if URL trait already exists to avoid duplicates
    const hasUrlTrait = existingTraits.some(
      trait => (trait.name === 'link-url' || (trait.label === 'Link URL'))
    );
    
    if (!hasUrlTrait) {
      // Add the URL trait
      existingTraits.push({
        type: 'text',
        label: 'Link URL',
        name: 'link-url',
        placeholder: 'https://example.com',
      });
      
      // Update traits
      imageModel.prototype.defaults.traits = existingTraits;
      
      // Add event handling for all image components
      editor.DomComponents.addType('image', {
        isComponent: el => el.tagName === 'IMG',
        extend: 'image',
        model: {
          init() {
            this.listenTo(this, 'change:attributes:link-url', this.handleLinkUrl);
          },
          handleLinkUrl() {
            const url = this.getAttributes()['link-url'];
            
            const parent = this.parent();
            const isWrappedByLink = parent && parent.get('type') === 'link';
            
            if (url && !isWrappedByLink) {
              // Alternative approach: use direct HTML manipulation
              const imgHtml = this.toHTML();
              const wrapper = this.parent();
              if (!wrapper) return;
              
              const index = wrapper.components().indexOf(this);
              
              // Remove the current image
              this.remove();
              
              // Create a link with the image inside
              const linkHtml = `<a href="${url}" target="_blank">${imgHtml}</a>`;
              
              // Add the link to the same position
              const added = wrapper.append(linkHtml, { at: index });
              
              // Select the newly added link
              if (added && added.length) {
                editor.select(added[0]);
              }
            } else if (!url && isWrappedByLink && parent && parent.components().length === 1) {
              // Extract the image
              const imgHtml = this.toHTML();
              const grandParent = parent.parent();
              if (!grandParent) return;
              
              const index = grandParent.components().indexOf(parent);
              
              // Remove the link
              parent.remove();
              
              // Add the image directly at the same position
              const added = grandParent.append(imgHtml, { at: index });
              
              // Select the newly added image
              if (added && added.length) {
                editor.select(added[0]);
              }
            } else if (url && isWrappedByLink && parent) {
              // Update existing link
              parent.addAttributes({ href: url });
            }
          }
        }
      });
      
      console.log('URL trait added to image component');
    } else {
      console.log('URL trait already exists on image component');
    }
    
    // Also update any existing image components in the canvas
    const wrapper = editor.DomComponents.getWrapper();
    if (wrapper) {
      wrapper.findType('image').forEach(component => {
        // Add the listener manually to existing components
        component.listenTo(component, 'change:attributes:link-url', () => {
          const url = component.getAttributes()['link-url'];
          
          const parent = component.parent();
          const isWrappedByLink = parent && parent.get('type') === 'link';
          
          if (url && !isWrappedByLink) {
            // Alternative approach: use direct HTML manipulation
            const imgHtml = component.toHTML();
            const componentWrapper = component.parent();
            if (!componentWrapper) return;
            
            const index = componentWrapper.components().indexOf(component);
            
            // Remove the current image
            component.remove();
            
            // Create a link with the image inside
            const linkHtml = `<a href="${url}" target="_blank">${imgHtml}</a>`;
            
            // Add the link to the same position
            const added = componentWrapper.append(linkHtml, { at: index });
            
            // Select the newly added link
            if (added && added.length) {
              editor.select(added[0]);
            }
          } else if (!url && isWrappedByLink && parent && parent.components().length === 1) {
            // Extract the image
            const imgHtml = component.toHTML();
            const grandParent = parent.parent();
            if (!grandParent) return;
            
            const index = grandParent.components().indexOf(parent);
            
            // Remove the link
            parent.remove();
            
            // Add the image directly at the same position
            const added = grandParent.append(imgHtml, { at: index });
            
            // Select the newly added image
            if (added && added.length) {
              editor.select(added[0]);
            }
          } else if (url && isWrappedByLink && parent) {
            // Update existing link
            parent.addAttributes({ href: url });
          }
        });
      });
    }
  });
  
  // Update trait manager to force refresh when an image is selected
  editor.on('component:selected', (component) => {
    if (component.get('type') === 'image') {
      // Force trait manager to refresh
      editor.TraitManager.render();
    }
  });
}