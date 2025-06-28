import type { Editor } from 'grapesjs'
import type { SwiperPluginOptions } from './types'
import type { BlockProperties } from 'grapesjs'

export default function loadBlocks(editor: Editor, opts: SwiperPluginOptions) {
  const blockManager = editor.BlockManager

  const blockProperties: BlockProperties = {
    label: opts.label || 'Slider',
    media: `
      <div class="gjs-block__media">
        <svg viewBox="0 0 24 24">
          <path fill="currentColor" d="M20 8H4V6h16v2m-2-6H6v2h12V2m4 10v8c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2v-8c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2m-2 0l-8 5-8-5h16z"/>
        </svg>
      </div>
    `,
    //if not using label - can use this above:  <div class="gjs-block-label">Slider</div>
    category: opts.category,
    content: {
      type: 'swiper-container',
      attributes: {
        'data-is-section': 'true',
        'data-section-type': 'swiper',
        tagName: 'Slider Section'
      }
    }
  }

  blockManager.add('swiper', blockProperties)
}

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
