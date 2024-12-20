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
