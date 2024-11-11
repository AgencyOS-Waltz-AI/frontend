'use client'
import { Badge } from '@/components/ui/badge'
import { BuilderBtns } from '@/types/projectTypes'
import {
  BuilderElement,
  useBuilder
} from '@/providers/builder/builder-provider'
import clsx from 'clsx'
import { Trash } from 'lucide-react'
import React from 'react'
import Image from 'next/image'
import imageSettings from '@/public/images/imageSettings.png'
import { inter } from '@/app/fonts'

type Props = {
  element: BuilderElement
}

const ImageComponent = (props: Props) => {
  console.log(props)
  const { dispatch, state } = useBuilder()
  const styles = props.element.styles

  const handleDragStart = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }

  const handleOnClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    dispatch({
      type: 'CHANGE_CLICKED_ELEMENT',
      payload: {
        elementDetails: props.element
      }
    })
  }

  const handleDeleteElement = () => {
    dispatch({
      type: 'DELETE_ELEMENT',
      payload: { elementDetails: props.element }
    })
  }

  return (
    <div
      data-testid={`image-component-${props.element.id}`}
      style={{
        ...styles,
        ...(styles.backgroundImage
          ? {
              background: `url(${styles.backgroundImage}) center/cover no-repeat`
            }
          : {})
      }}
      draggable
      onDragStart={e => handleDragStart(e, 'image')}
      onClick={handleOnClick}
      className={clsx(
        'relative m-[5px] flex w-full items-center justify-center p-[2px] text-[16px] transition-all',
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

      {/* Check if content is not an array */}
      {!Array.isArray(props.element.content) && (
        <Image
          src={props.element.content?.src || imageSettings} // Use optional chaining to access src safely
          alt='Image'
          width={Number(styles.width) || 100}
          height={Number(styles.height) || 100}
        />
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

export default ImageComponent
