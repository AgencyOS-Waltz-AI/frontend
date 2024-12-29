import { Editor } from "grapesjs";
import dropImageComponent from "./components/image";
import dropButtonComponent from "./components/button";


const GrapejsDropers = (editorRef: React.RefObject<Editor | null>) => {
    dropButtonComponent(editorRef)
    dropImageComponent(editorRef)
}

export default GrapejsDropers;