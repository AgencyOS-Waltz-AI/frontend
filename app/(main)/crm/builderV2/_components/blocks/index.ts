import { Editor } from 'grapesjs';
import { registerBasicBlocks } from './basic';

export const registerAllBlocks = (editor: Editor) => {
  // Register blocks from each category
  registerBasicBlocks(editor);
  
  // Add more block registrations here as you create new categories
}; 