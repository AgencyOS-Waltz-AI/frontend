'use client'
import { Badge } from '@/components/ui/badge'
import {
  BuilderElement,
  useBuilder
} from '@/providers/builder/builder-provider'
import clsx from 'clsx'
import { Trash } from 'lucide-react'
import React from 'react'
import { inter } from '@/app/fonts'

type Props = {
  element: BuilderElement
}

const TextComponent = (props: Props) => {
  const { dispatch, state } = useBuilder()

  const handleDeleteElement = () => {
    dispatch({
      type: 'DELETE_ELEMENT',
      payload: { elementDetails: props.element }
    })
  }
  const styles = props.element.styles

  const handleOnClickBody = (e: React.MouseEvent) => {
    e.stopPropagation()
    dispatch({
      type: 'CHANGE_CLICKED_ELEMENT',
      payload: {
        elementDetails: props.element
      }
    })
  }

  //WE ARE NOT ADDING DRAG DROP
  return (
    <div
      data-testid={`text-component-${props.element.id}`}
      style={{
        ...styles,
        ...(styles.backgroundImage
          ? {
              background: `url(${styles.backgroundImage}) center/cover no-repeat`
            }
          : {})
      }}
      className={clsx(
        'relative m-[5px] w-full p-[2px] text-[16px] transition-all',
        {
          '!border-blue-500':
            state.builder.selectedElement.id === props.element.id,

          '!border-solid':
            state.builder.selectedElement.id === props.element.id,
          'border-[1px] border-dashed border-slate-300': !state.builder.liveMode
        }
      )}
      onClick={handleOnClickBody}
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
      <span
        contentEditable={!state.builder.liveMode}
        onBlur={e => {
          const spanElement = e.target as HTMLSpanElement
          dispatch({
            type: 'UPDATE_ELEMENT',
            payload: {
              elementDetails: {
                ...props.element,
                content: {
                  innerText: spanElement.innerText
                }
              }
            }
          })
        }}
      >
        {!Array.isArray(props.element.content) &&
          props.element.content.innerText}
      </span>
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

export default TextComponent
