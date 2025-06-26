import { Editor } from 'grapesjs';

export const registerContactFormBlocks = (editor: Editor) => {
  editor.BlockManager.add('form-contact', {
    id: 'form-contact',
    label: '<i class="fa fa-envelope mr-1"></i> Contact Form',
    category: 'Forms',
    content: `
      <form class="max-w-md mx-auto p-6 bg-white rounded-lg shadow">
        <div class="mb-4">
          <label class="block text-gray-700 mb-2">Name</label>
          <input type="text" class="w-full px-3 py-2 border rounded" placeholder="Your name">
        </div>
        <div class="mb-4">
          <label class="block text-gray-700 mb-2">Email</label>
          <input type="email" class="w-full px-3 py-2 border rounded" placeholder="your@email.com">
        </div>
        <div class="mb-4">
          <label class="block text-gray-700 mb-2">Message</label>
          <textarea class="w-full px-3 py-2 border rounded" rows="4" placeholder="Your message"></textarea>
        </div>
        <button type="submit" class="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
          Send Message
        </button>
      </form>`,
  });
}; 