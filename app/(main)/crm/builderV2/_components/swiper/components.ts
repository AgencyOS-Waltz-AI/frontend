import type { Editor } from 'grapesjs'
import type {
  SwiperPluginOptions,
  SwiperOptions
  //SwiperInstance
} from './types'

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
                      src: 'https://via.placeholder.com/1920x560/FF5733/FFFFFF?text=Slide+1',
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
                      src: 'https://via.placeholder.com/1920x560/33FF57/FFFFFF?text=Slide+2',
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
                      src: 'https://via.placeholder.com/1920x560/5733FF/FFFFFF?text=Slide+3',
                      alt: 'Slide 3',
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
                      src: 'https://via.placeholder.com/1920x560/FFD700/FFFFFF?text=Slide+4',
                      alt: 'Slide 4',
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
                      src: 'https://via.placeholder.com/1920x560/33AAFF/FFFFFF?text=Slide+5',
                      alt: 'Slide 5',
                      style: 'width: 100%; height: 100%; object-fit: cover;'
                    }
                  }
                ]
              }
            ]
          },
          {
            type: 'div',
            attributes: {
              class: 'swiper-pagination',
              style:
                'position: absolute; right: 16.3rem; left: auto; width: auto; bottom: 48px;'
            }
          }
          // {
          //   type: 'div',
          //   attributes: { class: 'swiper-button-prev' }
          // },
          // {
          //   type: 'div',
          //   attributes: { class: 'swiper-button-next' }
          // }
        ],
        styles: `
        .swiper-heading-title-orange {
          font-size: 26px; 
          font-style: normal; 
          font-weight: 800; 
          line-height: 120%; 
          letter-spacing: -1.68px; 
          color: #E16D38;
        }
        .swiper-heading-title-dark {
          font-size: 28px; 
          font-style: normal; 
          font-weight: 800; 
          line-height: 120%; 
          letter-spacing: -1.68px; 
          color: #000;
        }
        .swiper-subtitle-dark {
          font-size: 18px;
           font-style: normal;
           font-weight: 400;
           line-height: 130%;
           letter-spacing: -0.7px;
            color: black;"
        }
        .swiper-subtitle-orange {
          font-size: 18px;
           font-style: normal;
           font-weight: 400;
           line-height: 130%;
            color: #E16D38;"
        }
        .swiper-subtitle-bold {
         font-size: 18px;
           font-style: normal;
           font-weight: 600;
           line-height: 130%;
            letter-spacing: -0.48px;
            color: black;"
        }
        .swiper {
            width: 100%;
            height: 560px;
          }
          .swiper-slide img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          /* Increased specificity for pagination */
          .swiper .swiper-pagination.swiper-pagination-bullets {
            position: absolute;
            right: 16.3rem;
            left: auto;
            width: auto;
            bottom: 48px;
            z-index: 10;
          }
          .swiper .swiper-pagination-bullet.swiper-pagination-bullet {
            background: #FFFFFF;
            opacity: 0.7;
            margin: 0 4px;
            width: 12px;
            height: 12px;
          }
          .swiper .swiper-pagination-bullet.swiper-pagination-bullet-active {
            opacity: 1;
            background: #E16D38;
          }

          /* Navigation Arrows */
          .swiper-button-next,
          .swiper-button-prev {
            width: 48px !important;
            height: 48px !important;
            border-radius: 50%;
            border: 1px solid #E16D38;
            background: transparent;
            transition: all 0.3s ease;
          }

          .swiper-button-next:hover,
          .swiper-button-prev:hover {
            background-color: #E16D38;
          }

          .swiper-button-next::after,
          .swiper-button-prev::after {
            font-size: 16px !important;
            font-weight: bold;
            color: #E16D38;
          }

          .swiper-button-next:hover::after,
          .swiper-button-prev:hover::after {
            color: #FFFFFF;
          }

          /* Custom arrow positioning */
          .swiper-button-prev {
            left: 64px;
            bottom: 32px;
            top: auto;
          }

          .swiper-button-next {
            left: 124px;
            bottom: 32px;
            top: auto;
          }

          /* Mobile styles */
          @media (max-width: 768px) {
            .swiper-button-prev {
              left: -10px;
              bottom: -20px;
            }
            
            .swiper-button-next {
              left: 50px;
              bottom: -20px;
            }
          }
          /* Mobile styles */
          @media (max-width: 780px) {
              .swipper-tab-wrapper {
              bottom: 3.6rem !important;
            }
          }
          @media (min-width: 768px) {
           .swiper-heading-title-orange {
            font-size: 40px;
           }
           .swiper-heading-title-dark {
            font-size: 40px;
           }
            .swiper-subtitle-bold {
            font-size: 24px;
           }
           .swiper-subtitle-dark {
            font-size: 24px;
            letter-spacing: -0.48px;
           }
           .swiper-subtitle-orange {
            font-size: 24px;
           }
          }
          @media (min-width: 1024px) {
           .swiper-heading-title-orange {
            font-size: 50px;
           }
           .swiper-heading-title-dark {
            font-size: 50px;
           }
          }
       
        `,
        script: function () {
          const options: SwiperOptions = {
            // slidesPerView: 1,
            spaceBetween: 30,
            centeredSlides: true,
            loop: true,
            autoplay: {
              // delay: 2500,
              delay: 10000,
              disableOnInteraction: false
            },
            pagination: {
              el: '.swiper-pagination',
              clickable: true
            },
            navigation: {
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev'
            }
            // effect: 'fade',
            // fadeEffect: {
            //   crossFade: true
            // }
          }

          // if (typeof window !== 'undefined' && window.Swiper) {
          //   const el = this as unknown as HTMLElement
          //   const swiper: SwiperInstance = new window.Swiper(el, options)

          //   el.addEventListener('mouseenter', () => {
          //     swiper.autoplay.stop()
          //   })
          if (typeof window !== 'undefined' && window.Swiper) {
            const el = this as unknown as HTMLElement
            // const swiper = new window.Swiper(el, options)

            // Hover effects remain commented out
            // el.addEventListener('mouseenter', () => {
            //   swiper.autoplay.stop()
            // })

            // el.addEventListener('mouseleave', () => {
            //   swiper.autoplay.start()
            // })
            void new window.Swiper(el, options)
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
        attributes: { class: 'swiper-wrapper' },
        styles: `
          .swiper-wrapper {
            height: 560px !important;
          }
        `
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

  // Add trait for images
  domc.addType('image', {
    isComponent: el => el.tagName === 'IMG',
    model: {
      defaults: {
        traits: [
          {
            type: 'select',
            name: 'object-fit',
            label: 'Object Fit',
            options: [
              { id: 'cover', name: 'Cover' },
              { id: 'contain', name: 'Contain' },
              { id: 'fill', name: 'Fill' },
              { id: 'none', name: 'None' },
              { id: 'scale-down', name: 'Scale Down' }
            ]
          }
        ]
      },
      init() {
        this.on('change:attributes:object-fit', this.handleObjectFit)
      },
      handleObjectFit() {
        //     const attributes = this.get('attributes')
        //     if (attributes && typeof attributes === 'object') {
        //       const objectFit = attributes['object-fit']
        //       if (objectFit) {
        //         this.addStyle({ 'object-fit': objectFit })
        //       }
        //     }
        //   }
        // }
        const attributes = this.get('attributes')
        if (!attributes) return

        const objectFit = attributes['object-fit']
        if (typeof objectFit === 'string') {
          this.addStyle({ 'object-fit': objectFit })
        }
      }
    }
  })
}
// export default (editor, opts = {}) => {
//   const dc = editor.DomComponents
// }

// styles:
// .swiper {
//   width: 100%;
//   height: 400px;
// }
// .swiper-slide img {
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
// }
// .swiper-button-next,
// .swiper-button-prev {
//   color: #ffffff;
//   background: rgba(0,0,0,0.5);
//   padding: 30px 20px;
//   border-radius: 5px;
// }
// .swiper-button-next:hover,
// .swiper-button-prev:hover {
//   background: rgba(0,0,0,0.8);
// }
// .swiper-pagination-bullet {
//   background: #ffffff;
//   opacity: 0.7;
// }
// .swiper-pagination-bullet-active {
//   opacity: 1;
// }
