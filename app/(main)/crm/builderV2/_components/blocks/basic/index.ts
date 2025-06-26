import { Editor } from 'grapesjs';

import { registerColumnBlocks }    from './column'; 
import { registerButtonBlocks } from './button';
import { registerVideoBlock } from './video';
import registerHeadingBlock from './heading';
import { registerSwiperBlock } from './swiper';


export const registerBasicBlocks = (editor: Editor) => {
  registerColumnBlocks(editor,{
    category      : 'Basic',
    rowHeight     : 75,
    labelColumn  :'1 Column',
    stylePrefix   :'gjs-',
    addBasicStyle : true,
    flexGrid      : true,
  });
  registerColumnBlocks(editor,{
    category      : 'Basic',
    rowHeight     : 75,
    labelColumn  :'2 Column',
    stylePrefix   :'gjs-',
    addBasicStyle : true,
    flexGrid      : true,
  });
  registerColumnBlocks(editor,{
    category      : 'Basic',
    rowHeight     : 75,
    labelColumn  :'3 Column',
    stylePrefix   :'gjs-',
    addBasicStyle : true,
    flexGrid      : true,
  });
  registerColumnBlocks(editor,{
    category      : 'Basic',
    rowHeight     : 75,
    labelColumn  :'3-7 Column',
    stylePrefix   :'gjs-',
    addBasicStyle : true,
    flexGrid      : true,
  });
  registerButtonBlocks(editor,{
    category      : 'Basic',
    labelColumn  :'Link Button',
    stylePrefix   :'gjs-',
  });
  registerButtonBlocks(editor,{
    category      : 'Basic',
    labelColumn  :'Social Button',
    stylePrefix   :'gjs-',
  });
  registerButtonBlocks(editor,{
    category      : 'Basic',
    labelColumn  :'Accordion Button',
    stylePrefix   :'gjs-',
  });
  registerButtonBlocks(editor,{
    category      : 'Basic',
    labelColumn  :'Modal Button',
    stylePrefix   :'gjs-',
  });
  registerVideoBlock(editor,{});
  registerHeadingBlock(editor,{});
  registerSwiperBlock(editor,{});
  // registerSectionBlocks(editor);
  // registerContainerBlocks(editor);
}; 