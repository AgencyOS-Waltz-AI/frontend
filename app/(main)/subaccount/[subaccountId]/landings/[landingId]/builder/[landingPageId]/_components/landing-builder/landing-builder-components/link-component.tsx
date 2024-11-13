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
import { inter } from '@/app/fonts'
import React from 'react'

type Props = {
  element: BuilderElement
}

const LinkComponent = (props: Props) => {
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

  // Check if content is an object with href property
  const isContentObject = (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    content: any
  ): content is { href?: string; innerText?: string } => {
    return (
      typeof content === 'object' && content !== null && !Array.isArray(content)
    )
  }

  // Enhance the href handling
  const getHref = (href?: string) => {
    if (!href) return '#' // Default to a safe URL
    if (href.startsWith('http') || href.startsWith('https')) return href
    if (href.startsWith('www.')) return `http://${href}` // Treat www links
    return href // Return as is for other formats
  }

  const isExternal =
    isContentObject(props.element.content) &&
    (props.element.content.href?.startsWith('http') ||
      props.element.content.href?.startsWith('www'))

  return (
    <div
      data-testid={`link-component-${props.element.id}`}
      style={{
        ...styles,
        ...(styles.backgroundImage
          ? {
              background: `url(${styles.backgroundImage}) center/cover no-repeat`
            }
          : {})
      }}
      draggable
      onDragStart={e => handleDragStart(e, 'text')}
      onClick={handleOnClickBody}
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

      {!Array.isArray(props.element.content) &&
        (state.builder.previewMode || state.builder.liveMode) &&
        (isExternal ? (
          <a
            target='_blank'
            rel='noreferrer' // Prevent security risks with target="_blank"
            href={getHref(props.element.content.href)}
          >
            {props.element.content.innerText}
          </a>
        ) : (
          <Link href={getHref(props.element.content.href)} target='_self'>
            {props.element.content.innerText}
          </Link>
        ))}

      {!state.builder.previewMode && !state.builder.liveMode && (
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
                    ...props.element?.content,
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

export default LinkComponent
