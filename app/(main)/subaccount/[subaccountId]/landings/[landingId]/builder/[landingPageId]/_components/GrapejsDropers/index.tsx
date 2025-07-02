import { Editor } from 'grapesjs'
import dropImageComponent from './components/image'
import dropButtonComponent from './components/button'
// import linkButtonComponent from './components/linkButton'

const GrapejsDropers = (editor: Editor) => {
  dropButtonComponent(editor)
  dropImageComponent(editor)
  // linkButtonComponent(editor)
}

export default GrapejsDropers
