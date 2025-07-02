import { Editor } from 'grapesjs'

export function addCustomStyles(editor: Editor) {
  const styleEl = document.createElement('style')
  styleEl.innerHTML = `
    /* Main editor panel styling */
    .gjs-pn-commands {
      background-color: #1E1E1E !important;
      border-bottom: 1px solid #333333 !important;
      padding: 0 !important;
      height: 44px !important;
      display: flex !important;
      align-items: center !important;
      width: 100% !important;
      overflow-x: auto !important;
    }
    
    /* Upper bar buttons styling */
    .gjs-pn-btn {
      margin: 0 !important;
      border-radius: 4px !important;
      background-color: transparent !important;
      color: #CAC9C9 !important;
      font-size: 14px !important;
      padding: 4px !important;
      transition: all 0.2s ease !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      min-width: 28px !important;
      min-height: 28px !important;
    }
    
    .gjs-pn-btn:hover {
      background-color: rgba(255, 255, 255, 0.1) !important;
    }
    
    .gjs-pn-btn.gjs-pn-active {
      background-color: rgba(232, 78, 54, 0.2) !important;
      color: #E84E36 !important;
    }
    
    .gjs-pn-btn svg {
      width: 18px !important;
      height: 18px !important;
    }
    
    /* Panel layout adjustments */
    .gjs-pn-views {
      background-color: #1E1E1E !important;
      border-right: 1px solid #333333 !important;
    }
    
    .gjs-pn-options {
      background-color: #1E1E1E !important;
      height: 44px !important;
      padding: 0 !important;
      display: none !important;
    }
    
    .gjs-pn-views-container {
      background-color: #1E1E1E !important;
      color: #FFFFFF !important;
      left: 0 !important;
      right: auto !important;
    }
    
    /* Main toolbar container */
    .toolbar-container {
      display: flex !important;
      align-items: center !important;
      width: 100% !important;
      position: relative !important;
      padding: 0 15px !important;
      justify-content: space-between !important;
      gap: 10px !important;
    }
    
    /* Left group - views and other buttons */
    .toolbar-left-group {
      display: flex !important;
      align-items: center !important;
      z-index: 10 !important;
    }
    
    /* Center group - device buttons */
    .toolbar-center-group {
      // display: flex !important;
      align-items: center !important;
      z-index: 10 !important;
    }
    
    /* Right group - contains editor icons and special buttons */
    .toolbar-right-group {
      display: flex !important;
      align-items: center !important;
      justify-content: flex-end !important;
      z-index: 10 !important;
    }
    
    /* Editor icons container */
    .editor-icons-container {
      display: flex !important;
      align-items: center !important;
      background-color: #2A2A2A !important;
      border-radius: 6px !important;
      padding: 2px !important;
      margin-right: 20px !important;
    }
    
    /* Special buttons container */
    .special-buttons-container {
      display: flex !important;
      align-items: center !important;
      gap: 8px !important;
    }
    
    /* Device buttons container */
    .device-buttons-container {
      display: flex !important;
      align-items: center !important;
      background-color: #2A2A2A !important;
      border-radius: 6px !important;
      padding: 2px !important;
    }

    /* Views buttons container */
    .views-buttons-container {
      display: flex !important;
      align-items: center !important;
      background-color: #2A2A2A !important;
      border-radius: 6px !important;
      padding: 2px !important;
      margin-right: 10px !important;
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
      line-height: 20px !important;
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
      margin-right: 8px !important;
      position: relative !important;
      width: 20px !important;
      height: 20px !important;
    }
    
    .ask-walter-btn:hover {
      background-color: rgba(168, 131, 251, 0.1) !important;
    }
    
    .ask-walter-icon::before {
      content: '' !important;
      position: absolute !important;
      top: 0 !important;
      left: 0 !important;
      width: 100% !important;
      height: 100% !important;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20' fill='none'%3E%3Cpath d='M6.64898 2.23451C6.3688 1.47733 5.29787 1.47733 5.01769 2.23451L4.62984 3.28264C4.54175 3.52069 4.35406 3.70838 4.11601 3.79647L3.06788 4.18431C2.31071 4.46449 2.31071 5.53543 3.06788 5.81561L4.11601 6.20345C4.35406 6.29154 4.54175 6.47923 4.62984 6.71728L5.01768 7.76541C5.29787 8.52259 6.3688 8.52259 6.64898 7.76541L7.03682 6.71728C7.12491 6.47923 7.3126 6.29154 7.55066 6.20345L8.59879 5.81561C9.35596 5.53543 9.35596 4.46449 8.59878 4.18431L7.55066 3.79647C7.3126 3.70838 7.12491 3.52069 7.03682 3.28264L6.64898 2.23451Z' fill='url(%23paint0_linear_19660_1824)'/%3E%3Cpath d='M13.6127 6.89807C13.0873 5.47837 11.0793 5.47837 10.554 6.89807L9.82679 8.86331C9.66162 9.30966 9.30971 9.66158 8.86336 9.82675L6.89811 10.554C5.47841 11.0793 5.47841 13.0873 6.89811 13.6126L8.86335 14.3398C9.3097 14.505 9.66162 14.8569 9.82679 15.3033L10.554 17.2685C11.0793 18.6882 13.0873 18.6882 13.6127 17.2685L14.3399 15.3033C14.505 14.8569 14.857 14.505 15.3033 14.3398L17.2686 13.6126C18.6883 13.0873 18.6883 11.0793 17.2686 10.554L15.3033 9.82675C14.857 9.66158 14.505 9.30966 14.3399 8.86332L13.6127 6.89807Z' fill='url(%23paint1_linear_19660_1824)'/%3E%3Cdefs%3E%3ClinearGradient id='paint0_linear_19660_1824' x1='-10' y1='5' x2='86.5' y2='15' gradientUnits='userSpaceOnUse'%3E%3Cstop stop-color='%235477CA'/%3E%3Cstop offset='1' stop-color='%23E231D3'/%3E%3C/linearGradient%3E%3ClinearGradient id='paint1_linear_19660_1824' x1='-10' y1='5' x2='86.5' y2='15' gradientUnits='userSpaceOnUse'%3E%3Cstop stop-color='%235477CA'/%3E%3Cstop offset='1' stop-color='%23E231D3'/%3E%3C/linearGradient%3E%3C/defs%3E%3C/svg%3E") !important;
      background-repeat: no-repeat !important;
      background-position: center !important;
      background-size: contain !important;
    }

    /* Block panel styling */
    .gjs-block-category {
      background-color: #1E1E1E !important;
      color: #fff !important;
      border-bottom: 1px solid #333 !important;
    }
    
    /* By default, hide all block content */
    .gjs-block-category .gjs-blocks-c {
      display: none !important;
    }
    
    /* Only show blocks content when category is open */
    .gjs-block-category.gjs-open .gjs-blocks-c {
      display: grid !important;
      grid-template-columns: repeat(4, 1fr) !important;
      gap: 5px !important;
      padding: 10px !important;
      background-color: #2A2A2A !important;
    }
    
    /* Rotate caret icon based on open/closed state */
    .gjs-block-category .gjs-title .gjs-caret-icon {
      transform: rotate(-90deg) !important;
      transition: transform 0.2s !important;
    }
    
    .gjs-block-category.gjs-open .gjs-title .gjs-caret-icon {
      transform: rotate(0deg) !important;
    }
    
    .gjs-block-category .gjs-title {
      border-bottom: none !important;
      padding: 10px 15px !important;
      font-weight: 500 !important;
      font-size: 15px !important;
      color: #fff !important;
      background-color: #1E1E1E !important;
      letter-spacing: 0.35px !important;
      display: flex !important;
      align-items: center !important;
      cursor: pointer !important;
    }
    
    .gjs-block-category.gjs-open .gjs-title {
      background-color: #1E1E1E !important;
    }
    
    .gjs-block-category .gjs-caret-icon {
      margin-right: 5px !important;
    }
    
    /* Individual block styling */
    .gjs-block {
      width: auto !important;
      height: auto !important;
      min-height: 80px !important;
      max-height: 80px !important;
      padding: 5px !important;
      margin: 0 !important;
      border-radius: 5px !important;
      border: none !important;
      color: #FFFFFF !important;
      background-color: #383838 !important;
      transition: all 0.2s !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      overflow: hidden !important;
    }
    
    .gjs-block:hover {
      background-color: #444444 !important;
    }
    
    .gjs-block__media {
      width: 30px !important;
      height: 30px !important;
      margin-bottom: 8px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
    }
    
    .gjs-block__media svg {
      width: 24px !important;
      height: 24px !important;
      fill: currentColor !important;
    }

    .template-block {
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      width: 100% !important;
      height: 100% !important;
      padding: 0 !important;
    }
    
    .template-block i.fa {
      font-size: 24px !important;
      margin-bottom: 8px !important;
    }
    
    .template-label {
      font-size: 11px !important;
      line-height: 1.2 !important;
      white-space: nowrap !important;
    }
    
    .gjs-block-label {
      font-size: 11px !important;
      line-height: 1.2 !important;
      text-align: center !important;
      white-space: nowrap !important;
    }
    
    .gjs-block-label {
      font-size: 11px !important;
      line-height: 1.2 !important;
      text-align: center !important;
      white-space: nowrap !important;
    }
    
    /* Selection styling */
    .gjs-selected {
      outline: 2px solid #E84E36 !important;
    }
    
    /* Dialog styling */
    .gjs-mdl-dialog {
      background-color: #1E1E1E !important;
      color: #FFFFFF !important;
      border-color: #333333 !important;
    }
    
    .gjs-btn-prim {
      background-color: #E84E36 !important;
      color: white !important;
    }
    
    .gjs-btn-prim:hover {
      background-color: #D43A26 !important;
    }
    
    /* Main editor panel styling */
    .gjs-pn-commands {
      background-color: #1E1E1E !important;
      border-bottom: 1px solid #333333 !important;
      padding: 0 !important;
      height: 44px !important;
      display: flex !important;
      align-items: center !important;
      width: 100% !important;
      z-index: 1000 !important;
      overflow-x: auto !important;
    }
    
    /* Fix buttons panel width */
    .gjs-pn-buttons {
      width: 100% !important;
    }

        /* Move right sidebar to left under options bar */
    .gjs-pn-views-container {
      left: 0 !important;
      right: auto !important;
      padding-top: 80px !important;
      width: 240px !important;
      display: none !important;
    }

    /* Adjust canvas to start from left sidebar */
    .gjs-cv-canvas {
      left: 480px !important;
      width: calc(100% - 480px) !important;
    }
    
    /* Tablet view (768px - 1024px) */
    @media (min-width: 768px) and (max-width: 1024px) {
      .gjs-cv-canvas {
        left: 400px !important;
        width: calc(100% - 400px) !important;
        margin-left: 0 !important;
        padding-left: 0 !important;
      }
    }
    
    /* Mobile view */
    @media (max-width: 767px) {
      .gjs-cv-canvas {
        left: 0 !important;
        width: 100% !important;
        padding-top: 54px !important; /* Added extra padding for the mobile header */
      }
      
      .gjs-pn-views-container {
        display: none !important;
      }
      
      /* Make sure the toolbar stays visible */
      .gjs-pn-commands {
        width: 100% !important;
        z-index: 1500 !important;
        overflow-x: auto !important;
      }
    }
    
    /* Orange AI container */
    .orange-ai-container {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
    }

    /* Responsive styles for imported content */
    .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
      box-sizing: border-box;
    }

    /* Responsive images */
    img {
      max-width: 100%;
      height: auto;
      display: block;
    }

    /* Responsive tables */
    table {
      width: 100%;
      max-width: 100%;
      overflow-x: auto;
      display: block;
    }

    /* Responsive iframes */
    iframe {
      max-width: 100%;
      width: 100%;
    }

    /* Responsive text */
    p, h1, h2, h3, h4, h5, h6 {
      word-wrap: break-word;
      margin: 0;
      padding: 0;
    }

    /* Responsive grid system */
    .row {
      display: flex;
      flex-wrap: wrap;
      margin: 0 -15px;
      width: 100%;
      box-sizing: border-box;
    }

    .col {
      flex: 1 0 0%;
      padding: 0 15px;
      box-sizing: border-box;
    }

    /* Responsive navigation */
    nav ul {
      display: flex;
      flex-wrap: wrap;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    nav li {
      margin: 0;
      padding: 0;
    }

    nav a {
      display: block;
      padding: 8px 12px;
      text-decoration: none;
    }

    /* Responsive sections */
    section {
      width: 100%;
      box-sizing: border-box;
      padding: 20px;
    }

    /* Mobile styles */
    @media (max-width: 768px) {
      .container {
        padding: 0 0.5rem;
      }
      
      .row {
        flex-direction: column;
        margin: 0;
      }
      
      .col {
        width: 100%;
        padding: 0;
        margin-bottom: 1rem;
      }

      nav ul {
        flex-direction: column;
      }

      nav li {
        width: 100%;
        text-align: center;
      }

      nav a {
        padding: 12px;
      }

      section {
        padding: 15px;
      }

      /* Adjust header for mobile */
      header {
        padding: 15px;
      }

      header h1 {
        font-size: 24px;
      }

      header p {
        font-size: 14px;
      }

      /* Adjust form elements for mobile */
      input, select, textarea {
        width: 100%;
        margin-bottom: 10px;
      }

      /* Stack buttons vertically on mobile */
      .button-group {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .button-group button {
        width: 100%;
      }
    }

    /* Tablet styles */
    @media (min-width: 769px) and (max-width: 1024px) {
      .container {
        padding: 0 1rem;
      }

      .col {
        flex: 0 0 50%;
        max-width: 50%;
      }
    }

    /* Ensure all elements use border-box */
    *, *:before, *:after {
      box-sizing: border-box;
    }

    /* Add viewport meta tag styles */
    @viewport {
      width: device-width;
      initial-scale: 1.0;
      maximum-scale: 1.0;
      user-scalable: no;
    }

    [data-gjs-type="table"] {
      border-collapse: separate !important;
      border-spacing: 0 !important;
      width: 100% !important;
      max-width: 600px !important;
      margin: 0 auto !important;
      table-layout: fixed !important;
    }
    
    /* Fix cells in tables */
    [data-gjs-type="table"] td, 
    [data-gjs-type="table"] th {
      padding: 5px !important;
      vertical-align: top !important;
      position: relative !important;
      word-wrap: break-word !important;
      overflow-wrap: break-word !important;
    }
    
    /* Fix nested tables */
    [data-gjs-type="table"] [data-gjs-type="table"] {
      width: 100% !important;
      max-width: 100% !important;
    }
    
    /* Fix row display */
    [data-gjs-type="row"],
    .gjs-row {
      clear: both !important;
      display: table !important;
      width: 100% !important;
      table-layout: fixed !important;
      margin-left: 0 !important;
      margin-right: 0 !important;
    }
    
    /* Fix cell display */
    [data-gjs-type="cell"],
    .gjs-cell {
      display: table-cell !important;
      vertical-align: top !important;
      float: none !important;
      padding: 0 5px !important;
      position: relative !important;
    }
    
    /* Fix text content */
    [data-gjs-type="text"] {
      word-wrap: break-word !important;
      overflow-wrap: break-word !important;
      position: static !important;
      display: block !important;
      clear: both !important;
    }
    
    /* Fix headers */
    h1, h2, h3, h4, h5, h6 {
      margin: 0 0 5px 0 !important;
      padding: 0 !important;
      line-height: 1.2 !important;
      font-weight: bold !important;
      display: block !important;
    }
    
    /* Fix button display */
    [data-gjs-type="button"],
    .gjs-button {
      display: inline-block !important;
      padding: 8px 16px !important;
      text-decoration: none !important;
      border-radius: 4px !important;
      text-align: center !important;
      position: relative !important;
      margin: 5px 0 !important;
    }
    
    /* Fix images */
    [data-gjs-type="image"],
    .gjs-image {
      max-width: 100% !important;
      height: auto !important;
      display: block !important;
      margin: 5px auto !important;
      position: relative !important;
    }
    
    /* Basic container */
    [data-gjs-type="wrapper"],
    .gjs-wrapper {
      max-width: 600px !important;
      margin: 0 auto !important;
      padding: 0 !important;
    }
    
    /* Main container for email content */
    .email-container {
      max-width: 600px !important;
      margin: 0 auto !important;
      padding: 10px !important;
    }
    
    /* Section containers */
    .email-section {
      margin-bottom: 10px !important;
      padding: 10px !important;
      clear: both !important;
      position: relative !important;
      display: block !important;
    }
    
    /* Footer specific */
    .email-footer {
      padding: 10px !important;
      text-align: center !important;
      font-size: 12px !important;
      clear: both !important;
      position: relative !important;
      display: block !important;
    }
    
    /* Social icons */
    .social-icons {
      display: table !important;
      width: auto !important;
      margin: 0 auto !important;
      text-align: center !important;
    }
    
    .social-icons a {
      display: table-cell !important;
      padding: 0 5px !important;
      text-align: center !important;
    }
    
    /* Button styles */
    .email-button {
      display: inline-block !important;
      padding: 8px 16px !important;
      text-decoration: none !important;
      border-radius: 4px !important;
      text-align: center !important;
      margin: 5px 0 !important;
    }
    
    /* Fix padding and margins */
    p {
      margin: 0 0 8px 0 !important;
      padding: 0 !important;
      line-height: 1.4 !important;
    }
    
    /* Fix td and div padding */
    td[class="gjs-cell"], div[class="gjs-cell"] {
      padding: 5px !important;
    }
    
    /* Add clearfix to prevent floating issues */
    .clearfix:after {
      content: "" !important;
      display: table !important;
      clear: both !important;
    }
    
    /* Fix for overlapping text */
    [data-gjs-type="text"] {
      position: static !important;
      overflow: visible !important;
    }
    
    /* Email client specific fixes */
    .ExternalClass {
      width: 100% !important;
    }
    
    .ExternalClass, .ExternalClass p, .ExternalClass span, .ExternalClass font, .ExternalClass td, .ExternalClass div {
      line-height: 100% !important;
    }
    
    /* Fix for Gmail */
    u + #body a {
      color: inherit !important;
      text-decoration: none !important;
      font-size: inherit !important;
      font-family: inherit !important;
      font-weight: inherit !important;
      line-height: inherit !important;
    }
    
    /* Fix for iOS devices */
    @media only screen and (min-device-width: 375px) and (max-device-width: 413px) {
      .email-container {
        min-width: 375px !important;
      }
    }
    
    /* Mobile responsiveness */
    @media screen and (max-width: 600px) {
      .email-container {
        width: 100% !important;
        max-width: 100% !important;
      }
      
      [data-gjs-type="cell"],
      .gjs-cell {
        display: block !important;
        width: 100% !important;
        padding: 5px !important;
      }
      
      [data-gjs-type="row"],
      .gjs-row {
        display: block !important;
      }
      
      .email-button {
        display: block !important;
        width: 100% !important;
      }
      
      /* Stack all columns on mobile */
      td[class="gjs-cell"], div[class="gjs-cell"] {
        width: 100% !important;
        display: block !important;
      }
    }
  `

  document.head.appendChild(styleEl)

  // Apply styles to the canvas frame as well
  editor.on('load', () => {
    try {
      const frameHead = editor.Canvas.getDocument().head
      const frameStyle = document.createElement('style')
      frameStyle.innerHTML = styleEl.innerHTML
      frameHead.appendChild(frameStyle)
    } catch (error) {
      console.error('Error applying styles to canvas frame:', error)
    }

    // Initialize block categories to be closed by default except the first one
    setTimeout(() => {
      const categories = document.querySelectorAll('.gjs-block-category')
      if (categories.length) {
        // Close all categories
        categories.forEach((category, index) => {
          if (index !== 0) {
            // Keep first one open
            category.classList.remove('gjs-open')
          } else {
            category.classList.add('gjs-open')
          }
        })
      }
    }, 100)
  })
}
