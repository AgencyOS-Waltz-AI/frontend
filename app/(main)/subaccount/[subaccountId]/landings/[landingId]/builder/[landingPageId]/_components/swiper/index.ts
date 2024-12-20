// import grapesjs from 'grapesjs'
// import loadComponents from './components'
// import loadBlocks from './blocks'

// export default grapesjs.plugins.add("swiperComponent", (editor, opts) => {
//   let options = {
//     label: 'Swiper',
//     name: 'cswiper',
//     category: 'Custom',
//     }
//   }
//   for(let name in options) {
//     if(!(name in opts)) opts[name] = options[name]
//   }
//   loadBlocks(editor, opts)
//   loadComponents(editor, opts)
// })
import type { Plugin } from 'grapesjs'
import loadComponents from './components'
import loadBlocks from './blocks'

interface SwiperPluginOptions {
  label?: string
  name?: string
  category?: string
  script?: string[]
  style?: string[]
}

const plugin: Plugin<SwiperPluginOptions> = (editor, opts = {}) => {
  const options: SwiperPluginOptions = {
    label: 'Swiper',
    name: 'swiper',
    category: 'Extra',
    script: ['https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js'],
    style: ['https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css'],
    ...opts
  }

  // Load components
  loadComponents(editor, options)
  // Load blocks
  loadBlocks(editor, options)
}

export default plugin
