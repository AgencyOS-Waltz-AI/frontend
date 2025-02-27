import { Editor } from 'grapesjs'
import dropImageComponent from './components/image'
import dropButtonComponent from './components/button'
// import linkButtonComponent from './components/linkButton'

const GrapejsDropers = (editorRef: React.RefObject<Editor | null>) => {
  dropButtonComponent(editorRef)
  dropImageComponent(editorRef)
  // linkButtonComponent(editor)
}

export default GrapejsDropers
