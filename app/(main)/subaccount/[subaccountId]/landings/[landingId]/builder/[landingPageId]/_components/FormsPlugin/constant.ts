import { ComponentDefinition } from 'grapesjs'

export const radioComponent = [
  {
    type: 'div',
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      'padding-top': '1rem',
      'padding-bottom': '1rem',
      border: '2px solid var(--border)',
      borderRadius: '6px',
      backgroundColor: 'var(--background)',
      width: '100%'
    },
    components: [
      {
        type: 'label',
        components: 'Gender',
        style: {
          fontSize: '0.875rem',
          fontWeight: '500',
          color: 'var(--foreground)',
          marginBottom: '0.5rem'
        }
      },
      {
        type: 'div',
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: '2rem'
        },
        components: [
          {
            type: 'div',
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            },
            components: [
              {
                type: 'radio',
                attributes: {
                  type: 'radio',
                  name: 'gender',
                  value: 'M',
                  'aria-label': 'Male',
                  role: 'radio'
                }
              },
              {
                type: 'label',
                components: 'M',
                attributes: {
                  for: 'gender-m'
                }
              }
            ]
          },
          {
            type: 'div',
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            },
            components: [
              {
                type: 'radio',
                attributes: {
                  type: 'radio',
                  name: 'gender',
                  value: 'F',
                  'aria-label': 'Female',
                  role: 'radio'
                }
              },
              {
                type: 'label',
                components: 'F',
                attributes: {
                  for: 'gender-f'
                }
              }
            ]
          },
          {
            type: 'div',
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            },
            components: [
              {
                type: 'radio',
                attributes: {
                  type: 'radio',
                  name: 'gender',
                  value: 'other',
                  'aria-label': 'Other',
                  role: 'radio'
                }
              },
              {
                type: 'label',
                components: 'Other',
                attributes: {
                  for: 'gender-other'
                }
              }
            ]
          }
        ]
      }
    ]
  }
] as ComponentDefinition[]
