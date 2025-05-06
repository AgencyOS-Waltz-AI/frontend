import { Editor } from 'grapesjs'

export default function ListItemPlugin(editor: Editor) {
  editor.DomComponents.addType('list-item', {
    extend: 'default',
    isComponent: el => el.classList?.contains('list-item'),
    model: {
      defaults: {
        styles: `
          .list-item {
            display: flex;
            align-items: flex-start;
            gap: 0.75rem; /* Equivalent to Tailwind gap-3 */
            padding-left: 1.25rem; /* Tailwind pl-5 */
            position: relative;
          }
          
          .list-item::before {
            content: '•';
            font-size: 1.25rem; /* Tailwind text-xl */
            line-height: 1.5rem;
            color: #000;
            flex-shrink: 0;
          }
          
          @media (max-width: 640px) {
            .list-item {
              gap: 0.5rem;
              padding-left: 1rem;
            }
            
            .list-item::before {
              font-size: 1rem;
            }
          }
        `
      }
    }
  })
}