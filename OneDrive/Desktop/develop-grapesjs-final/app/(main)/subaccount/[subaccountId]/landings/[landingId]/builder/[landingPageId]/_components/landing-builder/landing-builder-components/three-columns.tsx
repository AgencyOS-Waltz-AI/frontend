'use client'
import {
  BuilderElement,
  useBuilder
} from '@/providers/builder/builder-provider'
import React from 'react'
import RecursiveElement from './recursive'
import { v4 } from 'uuid'
import clsx from 'clsx'
import { Badge } from '@/components/ui/badge'
import { BuilderBtns, defaultStyles } from '@/types/projectTypes'
import { inter } from '@/app/fonts'

type Props = {
  element: BuilderElement
}

const ThreeColumns = (props: Props) => {
  const { id, content, type } = props.element
  const { dispatch, state } = useBuilder()

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleOnDrop = (e: React.DragEvent, type: string) => {
    e.stopPropagation()
    const componentType = e.dataTransfer.getData('componentType') as BuilderBtns
    switch (componentType) {
      case 'text':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: { innerText: 'Text Component' },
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
      case 'container':
        dispatch({
          type: 'ADD_ELEMENT',
          payload: {
            containerId: id,
            elementDetails: {
              content: [],
              id: v4(),
              name: 'Container',
              styles: { ...defaultStyles },
              type: 'container'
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
              content: [],
              id: v4(),
              name: 'Three Columns',
              styles: { ...defaultStyles },
              type: '3Col'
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
        elementDetails: props.element
      }
    })
  }

  return (
    <div
      data-testid={`threecols-component-${props.element.id}`}
      style={props.element.styles}
      className={clsx('relative p-4 transition-all', {
        'h-fit': type === 'container',
        'h-full': type === '__body',
        'm-4': type === 'container',
        '!border-blue-500':
          state.builder.selectedElement.id === props.element.id &&
          !state.builder.liveMode,
        '!border-solid':
          state.builder.selectedElement.id === props.element.id &&
          !state.builder.liveMode,
        'border-[1px] border-dashed border-slate-300': !state.builder.liveMode
      })}
      id='innerContainer'
      onDrop={e => handleOnDrop(e, id)}
      onDragOver={handleDragOver}
      draggable={type !== '__body'}
      onClick={handleOnClickBody}
      onDragStart={e => handleDragStart(e, 'container')}
    >
      {state.builder.selectedElement.id === props.element.id &&
        !state.builder.liveMode && (
          <Badge
            className={clsx(
              'absolute -left-[1px] -top-[23px] rounded-none rounded-t-lg',
              inter.className
            )}
          >
            {state.builder.selectedElement.name}
          </Badge>
        )}
      {Array.isArray(content) &&
        content.map(childElement => (
          <RecursiveElement key={childElement.id} element={childElement} />
        ))}
    </div>
  )
}

export default ThreeColumns
