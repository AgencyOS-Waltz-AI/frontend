'use client';

import React, { useEffect, useRef } from 'react';
import type { Editor } from 'grapesjs';

interface GrapesJSTraitPanelProps {
  editor: Editor | null;
}

const GrapesJSTraitPanel: React.FC<GrapesJSTraitPanelProps> = ({ editor }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!editor || !containerRef.current) return;
    
    // Clear the container
    containerRef.current.innerHTML = '';
    
    try {
      // Get the trait manager
      const traitManager = editor.TraitManager;
      
      // Render the trait manager directly into our container
      // This uses GrapesJS's built-in trait manager rendering
      const traitManagerEl = traitManager.render();
      
      // Append the trait manager element to our container
      containerRef.current.appendChild(traitManagerEl);
      
      // Add custom styling for the traits panel
      addTraitsPanelStyling();
      
    } catch (error) {
      console.error("Error rendering trait panel:", error);
      if (containerRef.current) {
        containerRef.current.innerHTML = 
          `<div class="flex items-center justify-center h-full text-red-400">
            Error loading trait panel: ${error}
          </div>`;
      }
    }
    
    // Clean up on unmount
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
      // Remove custom styling
      const styleEl = document.getElementById('gjs-traits-custom-style');
      if (styleEl) styleEl.remove();
    };
  }, [editor]);
  
  // Function to add custom styling for the traits panel
  const addTraitsPanelStyling = () => {
    // Remove any existing styling first
    const existingStyle = document.getElementById('gjs-traits-custom-style');
    if (existingStyle) existingStyle.remove();
    
    // Create style element
    const styleEl = document.createElement('style');
    styleEl.id = 'gjs-traits-custom-style';
    
    // Set the CSS styles to match the design in the image
    styleEl.innerHTML = `
      /* Main container styling */
      .gjs-trt-traits {
        background-color: #141414 !important;
        color: white;
        font-family: sans-serif;
        padding: 10px;
        width: 100%;
      }
      
      /* Remove any default padding/margins */
      .gjs-trt-trait__wrp {
        margin-bottom: 30px;
        padding: 0;
      }
      
      /* Trait item */
      .gjs-trt-trait {
        display: block;
      }
      
      /* Trait label */
      .gjs-label-wrp {
        margin-bottom: 12px;
        text-align: left;
      }
      
      .gjs-label {
        font-size: 16px;
        font-weight: normal;
        color: white;
        text-align: left;
        display: block;
      }
      
      /* Input field wrapper */
      .gjs-field-wrp {
        width: 100%;
      }
      
      /* Input field */
      .gjs-field {
        background-color: #1E1E1E !important;
        border: none;
        border-radius: 8px;
        overflow: hidden;
      }
      
      /* All types of inputs */
      .gjs-field input,
      .gjs-field select,
      .gjs-field textarea {
        background-color: #1E1E1E;
        color: #9ca3af;
        border: none;
        padding: 12px 16px;
        width: 100%;
        height: 50px;
        font-size: 14px;
        border-radius: 8px;
      }
      
      .gjs-field input::placeholder,
      .gjs-field select::placeholder,
      .gjs-field textarea::placeholder {
        color: #6b7280;
      }
      
      /* Fix spacing for the entire trait panel */
      .gjs-trt-traits {
        display: flex;
        flex-direction: column;
        gap: 0;
      }
      
      /* Remove any headers or extra elements */
      .gjs-trt-header,
      .gjs-trt-traits > div:not(.gjs-trt-trait__wrp) {
        display: none;
      }
      
      /* Override any default paddings */
      .gjs-one-bg {
        background-color: #141414 !important;
      }
      
      .gjs-two-color {
        color: white !important;
      }
      
      /* Ensure proper spacing between traits */
      .gjs-trt-trait__wrp:not(:last-child) {
        margin-bottom: 30px;
      }
      
      /* Adjust the layout to match the image */
      .gjs-trt-trait__wrp {
        padding: 0 40px;
      }
      
      /* Style for specific traits if needed */
      .gjs-trt-trait__wrp-id,
      .gjs-trt-trait__wrp-title {
        /* Specific styling for ID and Title fields if needed */
      }
    `;
    
    // Add style to document
    document.head.appendChild(styleEl);
    
    // Clean up any existing title, as we don't want it for this design
    setTimeout(() => {
      const existingTitles = containerRef.current?.querySelectorAll('.gjs-traits-panel__title');
      existingTitles?.forEach(title => title.remove());
    }, 50);
  };
  
  return (
    <div 
      ref={containerRef} 
      className="h-full overflow-auto bg-[#1E1E1E] text-white p-0"
    >
      {!editor && (
        <div className="flex items-center justify-center h-full text-gray-400">
          Editor not initialized
        </div>
      )}
    </div>
  );
};

export default GrapesJSTraitPanel;