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

const HeadingComponent = (props: Props) => {
  const { dispatch, state } = useBuilder()

  const handleDeleteElement = () => {
    dispatch({
      type: 'DELETE_ELEMENT',
      payload: { elementDetails: props.element }
    })
  }

  const styles = props.element.styles
  const headerLevel =
    (!Array.isArray(props.element.content) &&
      props.element.content.headerLevel) ||
    'h1'
  const HeadingTag = headerLevel as keyof JSX.IntrinsicElements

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
      data-testid={`heading-component-${props.element.id}`}
      style={{
        ...styles,
        fontFamily: styles.fontFamily || 'inherit', // Apply selected fontFamily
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
      <HeadingTag
        contentEditable={!state.builder.liveMode}
        onBlur={e => {
          const headerElement = e.target as HTMLElement
          dispatch({
            type: 'UPDATE_ELEMENT',
            payload: {
              elementDetails: {
                ...props.element,
                content: {
                  ...props.element.content,
                  innerText: headerElement.innerText
                }
              }
            }
          })
        }}
      >
        {!Array.isArray(props.element.content) &&
          props.element.content.innerText}
      </HeadingTag>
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

export default HeadingComponent
