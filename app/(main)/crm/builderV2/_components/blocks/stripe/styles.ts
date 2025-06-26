import type { Editor } from 'grapesjs';

export class StripeStyles {
  private editor: Editor;

  constructor(editor: Editor) {
    this.editor = editor;
  }

  addStyles() {
    this.editor.Css.addRules(`
      /* Component settings header */
      .gjs-trt-header {
        background-color: #232329;
        border-bottom: 1px solid #333;
        padding: 12px 15px;
        font-size: 16px;
        font-weight: 500;
        color: white;
      }
      
      /* Field styling */
      .gjs-trt-trait {
        padding: 5px 15px;
      }
      
      .gjs-trt-trait__label {
        font-size: 14px;
        color: #e0e0e0;
        font-weight: normal;
        margin-bottom: 8px;
      }
      
      /* Input styling */
      .gjs-field input,
      .gjs-field select {
        background-color: #2a2a33 !important;
        border: none !important;
        border-radius: 4px !important;
        color: #e0e0e0 !important;
        font-size: 14px !important;
        height: 38px !important;
        width: 100% !important;
        padding: 8px 12px !important;
      }
    `);
  }
} 