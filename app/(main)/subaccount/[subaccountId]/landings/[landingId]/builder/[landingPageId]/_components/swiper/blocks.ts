// export default (editor, opts = {}) => {
//   const bm = editor.BlockManager
//   const style = `
//   <style>
//     .swiper {
//       width: 100%;
//       height: 100%;
//     }

//     .swiper-slide {
//       text-align: center;
//       font-size: 18px;
//       background: #fff;
//       display: flex;
//       justify-content: center;
//       align-items: center;
//     }

//     .swiper-slide img {
//       display: block;
//       width: 100%;
//       height: 100%;
//       object-fit: cover;
//     }
//   </style>
//   `

//   bm.add(opts.name, {
//     label: `
//     <i class="fa-fa-arrows-h"></i>
//     <div class="gjs-block-label">
//         ${opts.label}
//     </div>`,
//     category: opts.category,
//     content: `
//     <div class="swiper mySwiper">

//         <div class="swiper-wrapper">

//             <div class="swiper-slide">Slide 1</div>
//             <div class="swiper-slide">Slide 2</div>
//             <div class="swiper-slide">Slide 3</div>
//             <div class="swiper-slide">Slide 4</div>
//             <div class="swiper-slide">Slide 5</div>

//         </div>
//         <div class="swiper-pagination"></div>

//         <div class="swiper-button-prev"></div>
//         <div class="swiper-button-next"></div>

//     </div>
//     ${style}
//     `
//   })
// }
import type { Editor } from 'grapesjs'
import type { SwiperPluginOptions } from './types'
import type { BlockProperties } from 'grapesjs'

export default function loadBlocks(editor: Editor, opts: SwiperPluginOptions) {
  const blockManager = editor.BlockManager

  const blockProperties: BlockProperties = {
    label: `
      <i class="fa fa-arrows-h"></i>
      <div class="gjs-block-label">${opts.label}</div>
    `,
    category: opts.category,
    content: {
      type: 'swiper-container'
    }
  }

  blockManager.add('swiper', blockProperties)
}
