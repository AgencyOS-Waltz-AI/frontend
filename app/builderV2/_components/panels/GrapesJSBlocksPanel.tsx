'use client';

import React, { useEffect, useRef } from 'react';
import type { Editor } from 'grapesjs';

interface GrapesJSBlocksPanelProps {
  editor: Editor | null;
}

const GrapesJSBlocksPanel: React.FC<GrapesJSBlocksPanelProps> = ({ editor }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!editor || !containerRef.current) return;
    
    try {
      // The correct way to access the blocks manager
      const blockManager = editor.BlockManager;
      
      // Clear container first
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
      
      // Get all blocks from the block manager
      const allBlocks = blockManager.getAll();
      
      // Render blocks in our custom container
      // According to the documentation, we need to call render() without arguments
      // to render all global blocks in the default container
      const renderedBlocks = blockManager.render(allBlocks.models);
      if (renderedBlocks) {
        containerRef.current.appendChild(renderedBlocks);
      }
      
    } catch (error) {
      console.error("Error rendering blocks panel:", error);
      // Show error message in the container
      if (containerRef.current) {
        containerRef.current.innerHTML = 
          `<div class="flex items-center justify-center h-full text-red-400">
            Error loading blocks panel
          </div>`;
      }
    }
    
    // Cleanup function
    return function cleanup() {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [editor]);
  
  return (
    <div ref={containerRef} className="h-full overflow-auto bg-[#1E1E1E] text-white p-2">
      {!editor && (
        <div className="flex items-center justify-center h-full text-gray-400">
          Editor not initialized
        </div>
      )}
    </div>
  );
};

export default GrapesJSBlocksPanel;