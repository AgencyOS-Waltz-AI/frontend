'use client'
import { Badge } from '@/components/ui/badge'
import {
  BuilderBtns,
  defaultStyles,
  defaultHeadingFontSize,
  defaultButtonStyles,
  defaultImageStyles
} from '@/types/projectTypes'
import {
  BuilderElement,
  useBuilder
} from '@/providers/builder/builder-provider'
import clsx from 'clsx'
import React from 'react'
import { v4 } from 'uuid'
import Recursive from './recursive'
import { Trash } from 'lucide-react'
import { inter } from '@/app/fonts'

type Props = { element: BuilderElement }

const Container = ({ element }: Props) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { id, content, name, styles, type } = element
  const { dispatch, state } = useBuilder()

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleOnDrop = (e: React.DragEvent, type: string) => {
    e.stopPropagation()
    const componentType = e.dataTransfer.getData('componentType') as BuilderBtns

    switch (componentType) {
      case 'button':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: { innerText: 'Button', href: '' },
              id: v4(),
              name: 'Button',
              styles: {
                ...defaultStyles,
                ...defaultButtonStyles
              },
              type: 'button'
            }
          }
        })
        break
      case 'text':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: { innerText: 'Text Element' },
              id: v4(),
              name: 'Text',
              styles: {
                color: 'black',
                ...defaultStyles
              },
              type: 'text'
            }
          }
        })
        break
      case 'heading': {
        const headerLevel = 'h1'
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: { innerText: 'Heading', headerLevel },
              id: v4(),
              name: `Heading ${headerLevel.charAt(1)}`, // Heading 1, Heading 2, etc.
              styles: {
                fontSize: defaultHeadingFontSize[headerLevel], // Set default font size
                color: 'black',
                ...defaultStyles
              },
              type: 'heading'
            }
          }
        })
        break
      }
      case 'link':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: {
                innerText: 'Link Element',
                href: ''
              },
              id: v4(),
              name: 'Link',
              styles: {
                color: 'black',
                ...defaultStyles
              },
              type: 'link'
            }
          }
        })
        break
      case 'list':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: { innerText: 'List Element' },
              id: v4(),
              name: 'List',
              styles: {
                color: 'black',
                ...defaultStyles
              },
              type: 'list'
            }
          }
        })
        break
      case 'video':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: {
                src: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
              },
              id: v4(),
              name: 'Video',
              styles: {},
              type: 'video'
            }
          }
        })
        break
      case 'script':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: {
                src: 'console.log("Hello World!")'
              },
              id: v4(),
              name: 'Script',
              styles: {},
              type: 'script'
            }
          }
        })
        break
      case 'image':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: {
                src: ''
              },
              id: v4(),
              name: 'Image',
              styles: {
                ...defaultImageStyles
              },
              type: 'image'
            }
          }
        })
        break
      case 'audio':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: {
                src: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/sign/Media/public/Stromase_ToutesLeMemes.mp3?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cmwiOiJNZWRpYS9wdWJsaWMvU3Ryb21hc2VfVG91dGVzTGVNZW1lcy5tcDMiLCJpYXQiOjE3MjkyMzI4NjUsImV4cCI6MTc2MDc2ODg2NX0.WrbdE9RT9VaoxgJff2oTgGJZ98_YYA82KCPhqx4uWxc&t=2024-10-18T06%3A27%3A42.757Z'
              },
              id: v4(),
              name: 'Audio',
              styles: {},
              type: 'audio'
            }
          }
        })
        break
      case 'container':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: [],
              id: v4(),
              name: 'Container',
              styles: {
                ...defaultStyles,
                display: 'flex',
                flexDirection: 'column'
              },
              type: 'container'
            }
          }
        })
        break
      case 'contactForm':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: [],
              id: v4(),
              name: 'Contact Form',
              styles: {},
              type: 'contactForm'
            }
          }
        })
        break
      // case 'paymentForm':
      //   dispatch({
      //     type: 'ADD_ELEMENT',
      //     payload: {
      //       containerId: id,
      //       elementDetails: {
      //         content: [],
      //         id: v4(),
      //         name: 'Contact Form',
      //         styles: {},
      //         type: 'paymentForm'
      //       }
      //     }
      //   })
      //   break
      case '2Col':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: [
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: { ...defaultStyles, width: '100%', display: 'flex' },
                  type: 'container'
                },
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: { ...defaultStyles, width: '100%', display: 'flex' },
                  type: 'container'
                }
              ],
              id: v4(),
              name: 'Two Columns',
              styles: { ...defaultStyles, display: 'flex' },
              type: '2Col'
            }
          }
        })
        break
      case '3Col':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: [
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: {
                    ...defaultStyles,
                    width: '100%',
                    display: 'flex'
                  },
                  type: 'container'
                },
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: { ...defaultStyles, width: '100%', display: 'flex' },
                  type: 'container'
                },
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: { ...defaultStyles, width: '100%', display: 'flex' },
                  type: 'container'
                }
              ],
              id: v4(),
              name: 'Three Columns',
              styles: { ...defaultStyles, display: 'flex' },
              type: '3Col'
            }
          }
        })
        break
      case '4Col':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: [
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: {
                    ...defaultStyles,
                    width: '100%',
                    display: 'flex'
                  },
                  type: 'container'
                },
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: { ...defaultStyles, width: '100%', display: 'flex' },
                  type: 'container'
                },
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: { ...defaultStyles, width: '100%', display: 'flex' },
                  type: 'container'
                },
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: { ...defaultStyles, width: '100%', display: 'flex' },
                  type: 'container'
                }
              ],
              id: v4(),
              name: 'Four Columns',
              styles: { ...defaultStyles, display: 'flex' },
              type: '4Col'
            }
          }
        })
        break
      case '2Row':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: [
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: { ...defaultStyles, width: '100%', display: 'flex' },
                  type: 'container'
                },
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: { ...defaultStyles, width: '100%', display: 'flex' },
                  type: 'container'
                }
              ],
              id: v4(),
              name: 'Two Rows',
              styles: { ...defaultStyles, display: 'flex' },
              type: '2Row'
            }
          }
        })
        break
      case '3Row':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: [
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: {
                    ...defaultStyles,
                    width: '100%',
                    display: 'flex'
                  },
                  type: 'container'
                },
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: { ...defaultStyles, width: '100%', display: 'flex' },
                  type: 'container'
                },
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: { ...defaultStyles, width: '100%', display: 'flex' },
                  type: 'container'
                }
              ],
              id: v4(),
              name: 'Three Rows',
              styles: { ...defaultStyles, display: 'flex' },
              type: '3Row'
            }
          }
        })
        break
      case '4Row':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: [
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: {
                    ...defaultStyles,
                    width: '100%',
                    display: 'flex'
                  },
                  type: 'container'
                },
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: { ...defaultStyles, width: '100%', display: 'flex' },
                  type: 'container'
                },
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: { ...defaultStyles, width: '100%', display: 'flex' },
                  type: 'container'
                },
                {
                  content: [],
                  id: v4(),
                  name: 'Container',
                  styles: { ...defaultStyles, width: '100%', display: 'flex' },
                  type: 'container'
                }
              ],
              id: v4(),
              name: 'Four Rows',
              styles: { ...defaultStyles, display: 'flex' },
              type: '4Row'
            }
          }
        })
        break
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDragStart = (e: React.DragEvent, type: string) => {
    if (type === '__body') return
    e.dataTransfer.setData('componentType', type)
  }

  const handleOnClickBody = (e: React.MouseEvent) => {
    e.stopPropagation()
    dispatch({
      type: 'CHANGE_CLICKED_ELEMENT',
      payload: {
        elementDetails: element
      }
    })
  }

  const handleDeleteElement = () => {
    dispatch({
      type: 'DELETE_ELEMENT',
      payload: {
        elementDetails: element
      }
    })
  }

  return (
    <div
      data-testid={`container-component-${id}`}
      style={{
        ...styles,
        ...(styles.backgroundImage
          ? {
              background: `url(${styles.backgroundImage}) center/cover no-repeat`
            }
          : {}),
        ...(styles.flexDirection === 'row' ||
        styles.flexDirection === 'row-reverse'
          ? { flexWrap: 'wrap' }
          : {})
      }}
      className={clsx('group relative p-4 transition-all', {
        'w-full max-w-full':
          type === 'container' ||
          type === '2Col' ||
          type === '3Col' ||
          type === '4Col' ||
          type === '2Row' ||
          type === '3Row' ||
          type === '4Row',
        'h-fit': type === 'container',
        'h-full': type === '__body',
        'overflow-scroll': type === '__body',
        'md:!flex-row flex flex-col':
          type === '2Col' || type === '3Col' || type === '4Col',
        'md:!flex-col flex flex-row':
          type === '2Row' || type === '3Row' || type === '4Row',
        '!border-blue-500':
          state.builder.selectedElement.id === id &&
          !state.builder.liveMode &&
          state.builder.selectedElement.type !== '__body',
        '!border-4 !border-yellow-400':
          state.builder.selectedElement.id === id &&
          !state.builder.liveMode &&
          state.builder.selectedElement.type === '__body',
        '!border-solid':
          state.builder.selectedElement.id === id && !state.builder.liveMode,
        'border-[1px] border-dashed border-slate-300': !state.builder.liveMode
      })}
      onDrop={e => handleOnDrop(e, id)}
      onDragOver={handleDragOver}
      draggable={type !== '__body'}
      onClick={handleOnClickBody}
      onDragStart={e => handleDragStart(e, 'container')}
    >
      <Badge
        className={clsx(
          'absolute -left-[1px] -top-[23px] hidden rounded-none rounded-t-lg',
          inter.className,
          {
            block:
              state.builder.selectedElement.id === element.id &&
              !state.builder.liveMode
          }
        )}
      >
        {element.name}
      </Badge>

      {Array.isArray(content) &&
        content.map(childElement => (
          <Recursive key={childElement.id} element={childElement} />
        ))}

      {state.builder.selectedElement.id === element.id &&
        !state.builder.liveMode &&
        state.builder.selectedElement.type !== '__body' && (
          <div className='absolute -right-[1px] -top-[25px] rounded-none rounded-t-lg bg-primary px-2.5 py-1 text-xs font-bold !text-white'>
            <Trash size={16} onClick={handleDeleteElement} />
          </div>
        )}
    </div>
  )
}

export default Container
