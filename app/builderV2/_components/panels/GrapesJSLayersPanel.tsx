'use client';

import React, { useEffect, useRef } from 'react';
import type { Editor } from 'grapesjs';

interface GrapesJSLayersPanelProps {
  editor: Editor | null;
}

const GrapesJSLayersPanel: React.FC<GrapesJSLayersPanelProps> = ({ editor }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!editor || !containerRef.current) return;
    
    // Clear the container
    containerRef.current.innerHTML = '';
    
    try {
      // Get the layer manager
      const layerManager = editor.Layers;
      
      // Render the layers view directly into our container
      // This uses GrapesJS's built-in layers rendering
      const layersEl = layerManager.render();
      
      // Append the layers element to our container
      containerRef.current.appendChild(layersEl);
      
    } catch (error) {
      console.error("Error rendering layers panel:", error);
      if (containerRef.current) {
        containerRef.current.innerHTML = 
          `<div class="flex items-center justify-center h-full text-red-400">
            Error loading layers panel: ${error}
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

export default GrapesJSLayersPanel;