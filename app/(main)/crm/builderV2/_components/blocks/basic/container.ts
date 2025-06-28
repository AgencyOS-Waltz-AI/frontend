import { Editor } from 'grapesjs';

export const registerContainerBlocks = (editor: Editor) => {
  editor.BlockManager.add('basic-container', {
    id: 'basic-container',
    label: '<i class="fa fa-box mr-1"></i> Container',
    category: 'Basic',
    content: `
      <div class="container mx-auto p-4">
        <div class="bg-white rounded-lg shadow p-6">
          <p>Container content goes here...</p>
        </div>
      </div>`,
  });
}; 