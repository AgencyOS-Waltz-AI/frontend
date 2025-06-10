// app/builderV2/_components/utils/customStyles.ts
import { Editor } from 'grapesjs';

export function addCustomStyles(editor: Editor) {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    /* Main editor panel styling */
    .gjs-pn-commands {
      background-color: #1E1E1E !important;
      border-bottom: 1px solid #333333;
      padding: 0;
      height: 44px;
      display: flex;
      align-items: center;
      width: 100%;
    }
    
    /* Upper bar buttons styling */
    .gjs-pn-btn {
      margin: 0;
      border-radius: 4px;
      background-color: transparent;
      color: #CAC9C9;
      font-size: 14px;
      padding: 4px;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 28px;
      min-height: 28px;
    }
    
    .gjs-pn-btn:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }
    
    .gjs-pn-btn.gjs-pn-active {
      background-color: rgba(232, 78, 54, 0.2);
      color: #E84E36;
    }
    
    .gjs-pn-btn svg {
      width: 18px;
      height: 18px;
    }
    
    /* Panel layout adjustments */
    .gjs-pn-views {
      background-color: #1E1E1E;
      border-right: 1px solid #333333;
    }
    
    .gjs-pn-options {
      background-color: #1E1E1E;
      height: 44px;
      padding: 0;
      display: none;
    }
    
    .gjs-pn-views-container {
      background-color: #1E1E1E;
      color: #FFFFFF;
      left: 0;
      right: auto;
    }
    
    /* Main toolbar container */
    .toolbar-container {
      display: flex;
      align-items: center;
      width: 100%;
      position: relative;
      padding: 0 15px;
    }
    
    /* Left group - views and other buttons */
    .toolbar-left-group {
      display: flex;
      align-items: center;
      z-index: 10;
    }
    
    /* Center group - device buttons */
    .toolbar-center-group {
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      align-items: center;
      z-index: 5;
    }
    
    /* Right group - contains editor icons and special buttons */
    .toolbar-right-group {
      margin-left: auto;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      z-index: 10;
    }
    
    /* Editor icons container */
    .editor-icons-container {
      display: flex;
      align-items: center;
      background-color: #2A2A2A;
      border-radius: 6px;
      padding: 2px;
      margin-right: 20px;
    }
    
    /* Special buttons container */
    .special-buttons-container {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    /* Device buttons container */
    .device-buttons-container {
      display: flex;
      align-items: center;
      background-color: #2A2A2A;
      border-radius: 6px;
      padding: 2px;
    }

    /* Views buttons container */
    .views-buttons-container {
      display: flex;
      align-items: center;
      background-color: #2A2A2A;
      border-radius: 6px;
      padding: 2px;
      margin-right: 10px;
    }
    
    /* Publish button styling */
    .publish-btn {
      background-color: #E84E36 !important;
      color: white !important;
      padding: 6px 16px !important;
      border-radius: 50px !important;
      font-weight: 500 !important;
      font-size: 14px !important;
      height: 36px !important;
      line-height: 20px;
      min-width: 120px !important;
      box-shadow: 0 1px 3px rgba(0,0,0,0.2) !important;
    }
    
        /* Ask Walter button styling */
    .ask-walter-btn {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      background-color: #212121 !important;
      color: #A883FB !important;
      padding: 6px 16px !important;
      border-radius: 50px !important;
      font-weight: 500 !important;
      font-size: 14px !important;
      height: 36px !important;
      line-height: 20px !important;
      min-width: 120px !important;
      box-shadow: 0 1px 3px rgba(0,0,0,0.2) !important;
      border: none !important;
    }
    
    .ask-walter-icon {
      margin-right: 8px;
      position: relative;
      width: 20px !important;
      height: 20px !important;
    }
    
    .ask-walter-btn:hover {
      background-color: rgba(168, 131, 251, 0.1) !important;
    }
    
    .ask-walter-icon::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20' fill='none'%3E%3Cpath d='M6.64898 2.23451C6.3688 1.47733 5.29787 1.47733 5.01769 2.23451L4.62984 3.28264C4.54175 3.52069 4.35406 3.70838 4.11601 3.79647L3.06788 4.18431C2.31071 4.46449 2.31071 5.53543 3.06788 5.81561L4.11601 6.20345C4.35406 6.29154 4.54175 6.47923 4.62984 6.71728L5.01768 7.76541C5.29787 8.52259 6.3688 8.52259 6.64898 7.76541L7.03682 6.71728C7.12491 6.47923 7.3126 6.29154 7.55066 6.20345L8.59879 5.81561C9.35596 5.53543 9.35596 4.46449 8.59878 4.18431L7.55066 3.79647C7.3126 3.70838 7.12491 3.52069 7.03682 3.28264L6.64898 2.23451Z' fill='url(%23paint0_linear_19660_1824)'/%3E%3Cpath d='M13.6127 6.89807C13.0873 5.47837 11.0793 5.47837 10.554 6.89807L9.82679 8.86331C9.66162 9.30966 9.30971 9.66158 8.86336 9.82675L6.89811 10.554C5.47841 11.0793 5.47841 13.0873 6.89811 13.6126L8.86335 14.3398C9.3097 14.505 9.66162 14.8569 9.82679 15.3033L10.554 17.2685C11.0793 18.6882 13.0873 18.6882 13.6127 17.2685L14.3399 15.3033C14.505 14.8569 14.857 14.505 15.3033 14.3398L17.2686 13.6126C18.6883 13.0873 18.6883 11.0793 17.2686 10.554L15.3033 9.82675C14.857 9.66158 14.505 9.30966 14.3399 8.86332L13.6127 6.89807Z' fill='url(%23paint1_linear_19660_1824)'/%3E%3Cdefs%3E%3ClinearGradient id='paint0_linear_19660_1824' x1='-10' y1='5' x2='86.5' y2='15' gradientUnits='userSpaceOnUse'%3E%3Cstop stop-color='%235477CA'/%3E%3Cstop offset='1' stop-color='%23E231D3'/%3E%3C/linearGradient%3E%3ClinearGradient id='paint1_linear_19660_1824' x1='-10' y1='5' x2='86.5' y2='15' gradientUnits='userSpaceOnUse'%3E%3Cstop stop-color='%235477CA'/%3E%3Cstop offset='1' stop-color='%23E231D3'/%3E%3C/linearGradient%3E%3C/defs%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: center;
      background-size: contain;
    }

    /* Block panel styling */
    .gjs-block-category {
      background-color: #1E1E1E;
    }
    
    .gjs-block-category .gjs-title,
    .gjs-block {
      color: #FFFFFF;
      background-color: #2C2C2C;
      border-color: #333333;
    }
    
    .gjs-block:hover {
      color: #FFFFFF;
      background-color: #3A3A3A;
    }
    
    /* Selection styling */
    .gjs-selected {
      outline: 2px solid #E84E36 !important;
    }
    
    /* Dialog styling */
    .gjs-mdl-dialog {
      background-color: #1E1E1E;
      color: #FFFFFF;
      border-color: #333333;
    }
    
    .gjs-btn-prim {
      background-color: #E84E36;
      color: white;
    }
    
    .gjs-btn-prim:hover {
      background-color: #D43A26;
    }
    
        /* Main editor panel styling */
    .gjs-pn-commands {
      background-color: #1E1E1E !important;
      border-bottom: 1px solid #333333;
      padding: 0;
      height: 44px;
      display: flex;
      align-items: center;
      width: 100%;
      z-index: 1000;
    }
    
    /* Fix buttons panel width */
    .gjs-pn-buttons {
      width: 100%;
    }
    
    /* Move right sidebar to left under options bar */
    .gjs-pn-views-container {
      left: 0 !important;
      right: auto !important;
      top: 44px !important;
      width: 240px !important;
    }
    
    /* Adjust canvas to start from left sidebar */
    .gjs-cv-canvas {
      left: 240px !important;
      width: calc(100% - 240px) !important;
    }
  `;
  
  document.head.appendChild(styleEl);
  
  // Apply styles to the canvas frame as well
  editor.on('load', () => {
    try {
      const frameHead = editor.Canvas.getDocument().head;
      const frameStyle = document.createElement('style');
      frameStyle.innerHTML = styleEl.innerHTML;
      frameHead.appendChild(frameStyle);
    } catch (error) {
      console.error('Error applying styles to canvas frame:', error);
    }
  });
}