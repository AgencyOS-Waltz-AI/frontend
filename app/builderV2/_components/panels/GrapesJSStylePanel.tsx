'use client';

import React, { useEffect, useRef } from 'react';
import type { Editor } from 'grapesjs';

interface GrapesJSStylePanelProps {
  editor: Editor | null;
}

const GrapesJSStylePanel: React.FC<GrapesJSStylePanelProps> = ({ editor }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!editor || !containerRef.current) return;
    
    // Clear the container
    containerRef.current.innerHTML = '';
    
    try {
      // Get the style manager
      const styleManager = editor.StyleManager;
      
      // Render the style manager directly into our container
      // This uses GrapesJS's built-in style manager rendering
      const styleManagerEl = styleManager.render();
      
      // Append the style manager element to our container
      containerRef.current.appendChild(styleManagerEl);
      
    } catch (error) {
      console.error("Error rendering style panel:", error);
      if (containerRef.current) {
        containerRef.current.innerHTML = 
          `<div class="flex items-center justify-center h-full text-red-400">
            Error loading style panel: ${error}
          </div>`;
      }
    }
    
    // Clean up on unmount
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [editor]);
  
  return (
    <div 
      ref={containerRef} 
      className="h-full overflow-auto bg-[#1E1E1E] text-white p-2"
    >
      {!editor && (
        <div className="flex items-center justify-center h-full text-gray-400">
          Editor not initialized
        </div>
      )}
    </div>
  );
};

export default GrapesJSStylePanel;