import type { Plugin } from 'grapesjs'
import loadComponents from './loadComponents'
import loadBlocks from './loadBlocks'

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

export interface SwiperOptions {
  spaceBetween: number
  centeredSlides: boolean
  loop: boolean
  autoplay: {
    delay: number
    disableOnInteraction: boolean
  }
  pagination: {
    el: string
    clickable: boolean
  }
  navigation: {
    nextEl: string
    prevEl: string
  }
}

export interface SwiperInstance {
  autoplay: {
    start: () => void
    stop: () => void
  }
}

declare global {
  interface Window {
    Swiper: new (element: HTMLElement, options: SwiperOptions) => SwiperInstance
  }
}


export const registerSwiperBlock: Plugin<SwiperPluginOptions> = (editor, opts = {}) => {
  const options: SwiperPluginOptions = {
    label: 'Swiper',
    name: 'swiper',
    category: 'Basic',
    script: ['https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js'],
    style: ['https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css'],
    ...opts
  }

  // Load components
  loadComponents(editor, options)
  // Load blocks
  loadBlocks(editor, options)
}