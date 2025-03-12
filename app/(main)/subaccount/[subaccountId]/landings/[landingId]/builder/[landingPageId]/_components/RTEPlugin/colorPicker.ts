interface ColorPickerOptions {
  onChange: (color: string) => void
  value?: string
  dark?: boolean
}

export class ColorPicker {
  private container: HTMLElement
  private onChange: (color: string) => void
  private colors: string[]
  private dark: boolean

  constructor(options: ColorPickerOptions) {
    this.onChange = options.onChange
    this.dark = options.dark || false
    this.colors = [
      '#000000',
      '#434343',
      '#666666',
      '#999999',
      '#b7b7b7',
      '#cccccc',
      '#d9d9d9',
      '#efefef',
      '#f3f3f3',
      '#ffffff',
      '#980000',
      '#ff0000',
      '#ff9900',
      '#ffff00',
      '#00ff00',
      '#00ffff',
      '#4a86e8',
      '#0000ff',
      '#9900ff',
      '#ff00ff'
    ]
    this.container = document.createElement('div')
    this.container.className = 'gjs-rte-color-picker'
    if (this.dark) {
      this.container.classList.add('gjs-rte-color-picker-dark')
    }
    this.initPicker()
  }

  private initPicker() {
    const grid = document.createElement('div')
    grid.className = 'gjs-rte-color-grid'

    this.colors.forEach(color => {
      const swatch = document.createElement('div')
      swatch.className = 'gjs-rte-color-swatch'
      swatch.style.backgroundColor = color
      swatch.setAttribute('data-color', color)
      swatch.addEventListener('click', () => this.onChange(color))
      grid.appendChild(swatch)
    })

    this.container.appendChild(grid)
  }

  public getElement(): HTMLElement {
    return this.container
  }

  public remove() {
    this.container.remove()
  }
}

export const createColorPicker = (options: ColorPickerOptions) => {
  return new ColorPicker(options)
}
