// customHeaderPlugin.tsx
import { Save } from 'lucide-react';
import React from 'react';
import { createRoot } from 'react-dom/client';
import type { Editor, Plugin } from 'grapesjs'


const customHeaderPlugin:Plugin = (editor) => {
  // Create a wrapper for the icon
  const iconWrapper = document.createElement('div');

  // Create root for React
  const root = createRoot(iconWrapper);

  // Render the Lucide icon into the wrapper using createRoot
  root.render(<Save size={20} color="#ffffff" />);

  // Add the button to the header
  editor.Panels.addButton('options', {
    id: 'save-button',
    className: 'custom-button',
    label: iconWrapper,
    command: 'save-command',
    attributes: {
    }
  });

  // Add the command
  editor.Commands.add('save-command', {
    run: (editor: Editor): void => {
      // Toggle the right sidebar panel
      const savePanel = editor.Panels.getPanel('save-dialog-panel')
       
      if (savePanel) {
        editor.Panels.removePanel('save-dialog-panel');
        editor.Panels.getPanel('views-container').set('visible', true);
  
      }else{
        editor.Panels.getPanel("views-container").set('visible', false);
         
        // Create main container
        const aiPanel = document.createElement('div');
        aiPanel.className = 'ai-panel';

        // Create header
        const header = document.createElement('div');
        header.className = 'ai-panel-header';
        const title = document.createElement('h2');
        title.textContent = 'AI Generation Content';
        header.appendChild(title);

        // Create content container
        const content = document.createElement('div');
        content.className = 'ai-panel-content';

        // Create description
        const description = document.createElement('p');
        description.className = 'ai-description';
        description.textContent = 'Once you will apply AI content it will change across all page, you can enhance it with button below';

        // Create Enhanced Content button
        const enhancedBtn = document.createElement('button');
        enhancedBtn.className = 'enhanced-button';
        const enhancedText = document.createElement('span');
        enhancedText.textContent = 'Enhanced Content';
        const backspaceIcon = document.createElement('span');
        backspaceIcon.className = 'backspace-icon';
        backspaceIcon.textContent = '×';
        enhancedBtn.append(enhancedText, backspaceIcon);

        // Create Generate AI Content button
        const generateBtn = document.createElement('button');
        generateBtn.className = 'generate-button';
        const generateText = document.createElement('span');
        generateText.textContent = 'Generate AI Content';
        const aiIcon = document.createElement('span');
        aiIcon.className = 'ai-icon';
        aiIcon.textContent = '✨';
        generateBtn.append(generateText, aiIcon);

        // Assemble the content
        content.append(description, enhancedBtn, generateBtn);
        aiPanel.append(header, content);

        editor.Panels.addPanel({
          id: 'save-dialog-panel',
          visible: true,
          buttons: [],
          position: 'right-top',
          content: aiPanel,
          attributes: {
            class: 'gjs-pn-views-container'
          }
        });

        // Add click handlers if needed
        enhancedBtn.addEventListener('click', () => {
          console.log('Enhanced Content clicked');
        });

        generateBtn.addEventListener('click', () => {
          console.log('Generate AI Content clicked');
        });

      } 
    }
  });

  // Add styles to the document head
  const style = document.createElement('style');
  style.innerHTML = `
    .custom-button {
      background-color: #4CAF50;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.3s ease;
    }
    
    .custom-button:hover {
      opacity: 0.8;
    }

    .custom-button svg {
      display: block;
    }

    /* Tooltip */
    .custom-button::after {
      content: attr(title);
      position: absolute;
      background-color: rgba(0, 0, 0, 0.8);
      color: white;
    
      border-radius: 4px;
    
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }

    .custom-button:hover::after {
      opacity: 1;
    }
    
    .ai-panel {
  box-sizing: border-box;
  position: absolute;
  right: 0;
  left:0;
  width: 100%; /* Adjusts based on the viewport width */
  height: 100vh;
  overflow-y: auto;
  border-left: 1px solid #EDEDED;
  background: #FFFFFF;
}

.ai-panel-header {
  box-sizing: border-box;
  position: relative;
  width: 100%;
  height: 56px;
  background: #FFFFFF;
  border-bottom: 1px solid #EDEDED;
  display: flex;
  align-items: center;
  padding-left: 16px;
}

.ai-panel-header h2 {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  color: #2F333B;
  margin: 0;
}

.ai-panel-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 16px;
  gap: 16px;
  width: 100%;
}

.ai-description {
  width: 100%;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: #646363;
  margin: 0;
}

.enhanced-button, .generate-button {
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 12px 16px;
  gap: 8px;
  width: 100%;
  max-width: 268px; /* Optional max width */
  height: 48px;
  border-radius: 40px;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
  cursor: pointer;
}

.enhanced-button {
  background: #FFFFFF;
  border: 1px solid #EDEDED;
  color: #646363;
}

.generate-button {
  background: #2E6CFF;
  border: none;
  color: #FFFFFF;
}

.backspace-icon, .ai-icon {
  width: 24px;
  height: 24px;
}

  `;

  document.head.appendChild(style);

  // Clean up function
  editor.on('destroy', () => {
    root.unmount();
    style.remove();
  });
};

export default customHeaderPlugin;
