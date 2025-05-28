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
}> = [
  { category: 'heading', title: 'Heading' },
  { category: 'subheading', title: 'Subheading' },
  { category: 'body', title: 'Body' },
  { category: 'buttons', title: 'Buttons' }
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
