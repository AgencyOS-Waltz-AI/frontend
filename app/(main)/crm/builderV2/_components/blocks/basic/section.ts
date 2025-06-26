import { Editor } from 'grapesjs';

export const registerSectionBlocks = (editor: Editor) => {
  editor.BlockManager.add('basic-section', {
    id: 'basic-section',
    label: '<i class="fa fa-square mr-1"></i> Section',
    category: 'Basic',
    content: `
      <section class="p-8 bg-gray-100 rounded-lg">
        <h2 class="text-2xl font-bold mb-4">Section title</h2>
        <p>Add your content here…</p>
      </section>`,
  });
}; 