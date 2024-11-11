'use client'
import { Badge } from '@/components/ui/badge'
import { BuilderBtns } from '@/types/projectTypes'
import {
  BuilderElement,
  useBuilder
} from '@/providers/builder/builder-provider'
import clsx from 'clsx'
import { Trash } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { inter } from '@/app/fonts'

type Props = {
  element: BuilderElement
}

const ButtonComponent = (props: Props) => {
  const { dispatch, state } = useBuilder()

  const handleDragStart = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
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

  const styles = props.element.styles

  const handleDeleteElement = () => {
    dispatch({
      type: 'DELETE_ELEMENT',
      payload: { elementDetails: props.element }
    })
  }

  return (
    <div
      data-testid={`button-component-${props.element.id}`}
      style={{
        ...styles,
        ...(styles.backgroundImage
          ? {
              background: `url(${styles.backgroundImage}) center/cover no-repeat`
            }
          : {})
      }}
      draggable
      onDragStart={e => handleDragStart(e, 'button')}
      onClick={handleOnClickBody}
      className={clsx(
        'relative m-[5px] p-[4px] transition-all',
        'cursor-pointer border-2 border-solid border-transparent hover:border-blue-500',
        {
          '!border-blue-500':
            state.builder.selectedElement.id === props.element.id
        }
      )}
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

      {!Array.isArray(props.element.content) && (
        <Link
          href={props.element.content.href || '#'}
          className='inline-block w-fit px-4 py-2 text-center'
          style={{ color: styles.color || 'inherit' }} // Apply color only to the link text
        >
          {props.element.content.innerText}
        </Link>
      )}

      {state.builder.selectedElement.id === props.element.id &&
        !state.builder.liveMode && (
          <div className='absolute -right-[1px] -top-[25px] rounded-none rounded-t-lg bg-primary px-2.5 py-1 text-xs font-bold !text-white'>
            <Trash
              className='cursor-pointer'
              size={16}
              onClick={handleDeleteElement}
            />
          </div>
        )}
    </div>
  )
}

export default ButtonComponent
