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

  // Main Swiper Container
  domc.addType('swiper-container', {
    model: {
      defaults: {
        tagName: 'div',
        draggable: true,
        droppable: true,
        attributes: { class: 'swiper' },
        components: [
          {
            type: 'swiper-wrapper',
            components: [
              {
                type: 'swiper-slide',
                components: [
                  {
                    type: 'image',
                    attributes: {
                      src: 'https://via.placeholder.com/800x400/FF5733/FFFFFF?text=Slide+1',
                      alt: 'Slide 1',
                      style: 'width: 100%; height: 100%; object-fit: cover;'
                    }
                  }
                ]
              },
              {
                type: 'swiper-slide',
                components: [
                  {
                    type: 'image',
                    attributes: {
                      src: 'https://via.placeholder.com/800x400/33FF57/FFFFFF?text=Slide+2',
                      alt: 'Slide 2',
                      style: 'width: 100%; height: 100%; object-fit: cover;'
                    }
                  }
                ]
              },
              {
                type: 'swiper-slide',
                components: [
                  {
                    type: 'image',
                    attributes: {
                      src: 'https://via.placeholder.com/800x400/5733FF/FFFFFF?text=Slide+3',
                      alt: 'Slide 3',
                      style: 'width: 100%; height: 100%; object-fit: cover;'
                    }
                  }
                ]
              }
            ]
          },
          {
            type: 'div',
            attributes: { class: 'swiper-pagination' }
          },
          {
            type: 'div',
            attributes: { class: 'swiper-button-prev' }
          },
          {
            type: 'div',
            attributes: { class: 'swiper-button-next' }
          }
        ],
        styles: `
          .swiper {
            width: 100%;
            height: 400px;
          }
          .swiper-slide img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          .swiper-button-next,
          .swiper-button-prev {
            color: #ffffff;
            background: rgba(0,0,0,0.5);
            padding: 30px 20px;
            border-radius: 5px;
          }
          .swiper-button-next:hover,
          .swiper-button-prev:hover {
            background: rgba(0,0,0,0.8);
          }
          .swiper-pagination-bullet {
            background: #ffffff;
            opacity: 0.7;
          }
          .swiper-pagination-bullet-active {
            opacity: 1;
          }
        `,
        script: function () {
          const options = {
            slidesPerView: 1,
            spaceBetween: 0,
            loop: true,
            autoplay: {
              delay: 3000,
              disableOnInteraction: false
            },
            pagination: {
              el: '.swiper-pagination',
              clickable: true
            },
            navigation: {
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev'
            },
            effect: 'fade',
            fadeEffect: {
              crossFade: true
            }
          }

          // Initialize Swiper
          if (typeof window !== 'undefined' && (window as any).Swiper) {
            const swiper = new (window as any).Swiper(this, options)
            // or: const swiper = new (window as any).Swiper(this, options)

            // Pause autoplay on hover
            this.addEventListener('mouseenter', () => {
              swiper.autoplay.stop()
            })

            this.addEventListener('mouseleave', () => {
              swiper.autoplay.start()
            })
          }
        },
        'script-deps': opts.script
      }
    }
  })

  // Swiper Wrapper Component
  domc.addType('swiper-wrapper', {
    model: {
      defaults: {
        tagName: 'div',
        draggable: false,
        droppable: true,
        attributes: { class: 'swiper-wrapper' }
      }
    }
  })

  // Swiper Slide Component
  domc.addType('swiper-slide', {
    model: {
      defaults: {
        tagName: 'div',
        draggable: true,
        droppable: true,
        attributes: { class: 'swiper-slide' },
        styles: `
          .swiper-slide {
            text-align: center;
            background: #f8f9fa;
            display: flex;
            justify-content: center;
            align-items: center;
            overflow: hidden;
          }
        `
      }
    }
  })
}
