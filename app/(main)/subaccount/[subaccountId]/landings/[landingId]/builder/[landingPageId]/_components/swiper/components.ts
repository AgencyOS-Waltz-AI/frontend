/* eslint-disable @typescript-eslint/no-explicit-any */
// export default (editor, opts = {}) => {
//   const dc = editor.DomComponents
// }
import type { Editor } from 'grapesjs'
import type { SwiperPluginOptions } from './types'

export default function loadComponents(
  editor: Editor,
  opts: SwiperPluginOptions
) {
  const domc = editor.DomComponents

  domc.addType('swiper-container', {
    model: {
      defaults: {
        tagName: 'div',
        draggable: true,
        droppable: true,
        attributes: { class: 'swiper' },
        components: [
          { type: 'swiper-wrapper' },
          { type: 'div', attributes: { class: 'swiper-pagination' } },
          { type: 'div', attributes: { class: 'swiper-button-prev' } },
          { type: 'div', attributes: { class: 'swiper-button-next' } }
        ],
        styles: `
          .swiper {
            width: 100%;
            height: 400px;
          }
        `,
        script: function () {
          const options = {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            pagination: {
              el: '.swiper-pagination',
              clickable: true
            },
            navigation: {
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev'
            }
          }

          // Initialize Swiper
          if (typeof window !== 'undefined' && (window as any).Swiper) {
            new (window as any).Swiper(this, options)
          }
        },
        'script-deps': opts.script
      }
    }
  })

  domc.addType('swiper-wrapper', {
    model: {
      defaults: {
        tagName: 'div',
        draggable: false,
        droppable: true,
        attributes: { class: 'swiper-wrapper' },
        components: [
          { type: 'swiper-slide' },
          { type: 'swiper-slide' },
          { type: 'swiper-slide' }
        ]
      }
    }
  })

  domc.addType('swiper-slide', {
    model: {
      defaults: {
        tagName: 'div',
        draggable: true,
        droppable: true,
        attributes: { class: 'swiper-slide' },
        components: [
          {
            type: 'text',
            content: 'Slide Content'
          }
        ],
        styles: `
          .swiper-slide {
            text-align: center;
            font-size: 18px;
            background: #fff;
            display: flex;
            justify-content: center;
            align-items: center;
          }
        `
      }
    }
  })
}
