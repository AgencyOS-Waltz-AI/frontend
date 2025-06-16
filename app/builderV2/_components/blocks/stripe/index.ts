import type { Editor } from 'grapesjs';
import { StripeComponent } from './component';
import { StripeBlock } from './block';
import { StripeTraits } from './traits';
import { StripeStyles } from './styles';

export class StripeButtonPlugin {
  private editor: Editor;
  private isPreviewMode: boolean = false;

  constructor(editor: Editor) {
    this.editor = editor;
    this.init();
  }

  private init() {
    // Set up custom traits
    this.setupCustomTraits();
    
    // Register the component
    this.registerComponent();
    
    // Register the block
    this.registerBlock();
    
    // Add custom CSS
    this.addStyles();
    
    // Set up event listeners for preview mode
    this.setupPreviewModeListeners();

    // Make "stripe-button" class private to hide from Style Manager
    this.editor.on('selector:add', selector => {
      if (selector.getFullName().includes('stripe-button')) {
        selector.set('private', 1);
      }
    });
  }

  private setupPreviewModeListeners() {
    // Track when preview mode is enabled
    this.editor.on('run:preview', () => {
      // console.log('Preview Mode Enabled');
      this.isPreviewMode = true;
    });

    // Track when preview mode is disabled
    this.editor.on('stop:preview', () => {
      // console.log('Preview Mode Disabled');
      this.isPreviewMode = false;
    });
  }

  private setupCustomTraits() {
    const traits = new StripeTraits(this.editor);
    traits.register();
  }

  private registerComponent() {
    const component = new StripeComponent(this.editor, this);
    component.register();
  }

  private registerBlock() {
    const block = new StripeBlock(this.editor);
    block.register();
  }

  private addStyles() {
    const styles = new StripeStyles(this.editor);
    styles.addStyles();
  }

  // Expose isPreviewMode for component to use
  get previewMode(): boolean {
    return this.isPreviewMode;
  }
}