import type { Component } from 'grapesjs'

export interface SwiperPluginOptions {
  label?: string
  name?: string
  category?: string
  script?: string[]
  style?: string[]
}

export interface SwiperComponent extends Component {
  init(): void
  updated(): void
  removed(): void
}

// Export Swiper types
export interface SwiperOptions {
  // slidesPerView: number
  spaceBetween: number
  centeredSlides: boolean
  // loop: boolean
  autoplay: {
    delay: number
    disableOnInteraction: boolean
  }
  pagination: {
    el: string
    clickable: boolean
  }
  // navigation: {
  //   nextEl: string
  //   prevEl: string
  // }
  // effect: string
  // fadeEffect: {
  //   crossFade: boolean
  // }
}

export interface SwiperInstance {
  autoplay: {
    start: () => void
    stop: () => void
  }
}

// Extend Window interface
// declare global {
//   interface Window {
//     Swiper: new (element: HTMLElement, options: SwiperOptions) => SwiperInstance
//   }
// }
declare global {
  interface Window {
    Swiper: new (element: HTMLElement, options: SwiperOptions) => SwiperInstance
  }
}
