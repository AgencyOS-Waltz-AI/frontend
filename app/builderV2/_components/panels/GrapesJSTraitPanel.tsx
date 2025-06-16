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

export default GrapesJSTraitPanel;