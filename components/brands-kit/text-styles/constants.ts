import { TextStyleCategory } from './type'

export const FONT_SETTINGS = {
  heading: {
    family: 'Instrument Sans',
    weight: 'Regular',
    size: 40,
    letterSpacing: 120,
    lineHeight: 48
  },
  subheading: {
    family: 'Instrument Sans',
    weight: 'Regular',
    size: 24,
    letterSpacing: 100,
    lineHeight: 32
  },
  body: {
    family: 'Instrument Sans',
    weight: 'Regular',
    size: 16,
    letterSpacing: 100,
    lineHeight: 24
  },
  buttons: {
    family: 'Instrument Sans',
    weight: 'Medium',
    size: 14,
    letterSpacing: 100,
    lineHeight: 20
  }
}

export const TEXT_STYLE_CATEGORY: Array<{
  category: TextStyleCategory
  title: string
  titleStyleClass: string
}> = [
  { category: 'heading', title: 'Heading', titleStyleClass: 'font-bold text-gray-900 text-1xl sm:text-2xl md:text-3xl' },
  { category: 'subheading', title: 'Subheading', titleStyleClass: 'font-regular text-gray-900 text-base sm:text-lg' },
  { category: 'body', title: 'Body', titleStyleClass: 'font-regular text-gray-900 text-base sm:text-lg' },
  { category: 'buttons', title: 'Buttons', titleStyleClass: 'font-semibold text-gray-900 text-base sm:text-lg' }
]

export const FONT_OPTIONS = [
  // {
  //   label: 'Uploaded Fonts',
  //   options: [
  //     {
  //       value: 'Instrument Sans',
  //       label: 'Instrument Sans',
  //       fontFamily: "'Instrument Sans', sans-serif"
  //     }
  //   ]
  // },
  {
    label: 'Popular Fonts',
    options: [
      {
        value: 'Instrument Sans',
        label: 'Instrument Sans',
        fontFamily: "'Instrument Sans', sans-serif"
      },
      {
        value: 'Hammersmith One',
        label: 'Hammersmith One',
        fontFamily: "'Hammersmith One', sans-serif",
        fontWeight: 'bold'
      },
      {
        value: 'Gasok One',
        label: 'Gasok One',
        fontFamily: "'Gasok One', sans-serif",
        fontWeight: 'bold'
      },
      {
        value: 'Fredoka',
        label: 'Fredoka',
        fontFamily: "'Fredoka', sans-serif"
      },
      {
        value: 'Fontspring',
        label: 'Fontspring',
        fontFamily: "'Fontspring', sans-serif",
        fontWeight: 'bold'
      },
      { value: 'Erica', label: 'Erica', fontFamily: "'Erica', sans-serif" },
      {
        value: 'NOTABLE',
        label: 'NOTABLE',
        fontFamily: "'NOTABLE', sans-serif",
        fontWeight: 'bold'
      }
    ]
  }
]
