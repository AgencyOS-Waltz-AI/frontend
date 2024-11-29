import { BlockProperties, ComponentDefinition, Editor } from "grapesjs"
import gjsForms from 'grapesjs-plugin-forms'
import { radioComponent } from "./constant"

const FormPlugin = (editor: Editor) => {
  const wrappedGJSForms = (editor: Editor) => {
    const category = 'Forms'
    const bm = editor.BlockManager
    const originalAdd = bm.add.bind(bm)

    editor.on('component:selected', (component) => {
      // Find the parent form component
      let formComponent = component;

      if (formComponent) {
        const isFirstClick = !formComponent.get('_wasClicked');

        if (isFirstClick) {
          formComponent.set('_wasClicked', true);
          while (formComponent && formComponent.get('type') !== 'form') {
            formComponent = formComponent.parent();
          }
          editor.select(formComponent);
        } else {
          formComponent.set('_wasClicked', false);
          editor.select(component);
        }
      }
    });

    bm.add = (id: string, opts: BlockProperties) => {
      let options = { ...opts };

      if (opts?.label === 'Form') {
        options = {
          ...opts,
          content: {
            ...(opts.content as ComponentDefinition),
            components: ((opts?.content as ComponentDefinition)?.components as ComponentDefinition[])?.map((item: ComponentDefinition) => {
              if (
                Array.isArray(item?.components) &&
                typeof item?.components?.[0] !== 'string' &&
                item?.components?.[0]?.components === 'Gender'
              ) {
                return radioComponent
              }

              return item;
            }) as ComponentDefinition[],
          } as ComponentDefinition,
        };
      }

      return originalAdd(id, { ...options, category });
    };

    gjsForms(editor, {})
    bm.add = originalAdd
  }

  return wrappedGJSForms(editor)
}

export default FormPlugin
