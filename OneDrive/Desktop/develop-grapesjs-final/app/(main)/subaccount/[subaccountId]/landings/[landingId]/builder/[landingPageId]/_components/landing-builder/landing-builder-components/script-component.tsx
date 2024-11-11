'use client'
import { Badge } from '@/components/ui/badge'
import {
  BuilderElement,
  useBuilder
} from '@/providers/builder/builder-provider'
import clsx from 'clsx'
import { Trash, Code } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { inter } from '@/app/fonts'

type Props = {
  element: BuilderElement
}

// Refined Type guard to check if content is an object with a 'src' property, not an array
const hasSrc = (
  content: BuilderElement['content']
): content is { src: string } => {
  return (
    typeof content === 'object' &&
    !Array.isArray(content) &&
    content !== null &&
    'src' in content
  )
}

const ScriptComponent = ({ element }: Props) => {
  const { dispatch, state } = useBuilder()
  const [isEditing, setIsEditing] = useState(false)

  const handleOnClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!state.builder.previewMode && !state.builder.liveMode) {
      setIsEditing(true)
    }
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
      payload: { elementDetails: element }
    })
  }

  // Execute the script in preview mode with delay, or immediately in live mode
  useEffect(() => {
    if (
      (state.builder.previewMode || state.builder.liveMode) &&
      hasSrc(element.content)
    ) {
      const executeScript = () => {
        if (hasSrc(element.content)) {
          // Double-check that content has `src`
          const script = document.createElement('script')
          script.innerHTML = element.content.src // Safely access 'src' here
          script.async = true
          document.head.appendChild(script)

          // Cleanup script on component unmount
          return () => {
            document.head.removeChild(script)
          }
        }
      }

      if (state.builder.previewMode) {
        const delayId = setTimeout(executeScript, 500) // 0.5 second delay in preview mode
        return () => clearTimeout(delayId) // Clear timeout if component unmounts early
      } else {
        // Execute immediately in live mode
        return executeScript()
      }
    }
  }, [element.content, state.builder.previewMode, state.builder.liveMode])

  return (
    <div
      data-testid={`script-component-${element.id}`}
      onClick={handleOnClick}
      className={clsx(
        'relative m-[5px] flex w-full items-center justify-center p-[2px] text-[16px] transition-all',
        {
          '!border-blue-500': state.builder.selectedElement.id === element.id,
          '!border-solid': state.builder.selectedElement.id === element.id,
          'border-[1px] border-dashed border-slate-300':
            !state.builder.liveMode,
          hidden: state.builder.previewMode || state.builder.liveMode // Hide in preview/live mode
        }
      )}
      style={{ minHeight: '20px', minWidth: '20px' }}
    >
      {/* Badge for the component in builder mode */}
      {state.builder.selectedElement.id === element.id &&
        !state.builder.liveMode && (
          <Badge
            className={clsx(
              'absolute -left-[1px] -top-[23px] rounded-none rounded-t-lg',
              inter.className
            )}
          >
            {element.name}
          </Badge>
        )}

      {/* Script placeholder and edit icon in builder mode */}
      {!isEditing && !state.builder.previewMode && !state.builder.liveMode && (
        <div className='flex items-center text-muted-foreground'>
          <Code size={20} />
          <span className='ml-1 text-xs'>Add Script</span>
        </div>
      )}

      {/* Editable textarea for adding script content */}
      {isEditing && (
        <textarea
          autoFocus
          defaultValue={
            hasSrc(element.content) ? element.content.src || '' : ''
          }
          onBlur={e => {
            const newSrc = e.target.value
            setIsEditing(false)
            dispatch({
              type: 'UPDATE_ELEMENT',
              payload: {
                elementDetails: {
                  ...element,
                  content: { ...element.content, src: newSrc }
                }
              }
            })
          }}
          placeholder='Enter script content here...'
          className='h-20 w-full resize-none rounded border border-gray-300 p-2'
          onClick={e => e.stopPropagation()} // Prevent blur when clicking inside
        />
      )}

      {/* Trash icon for deletion in builder mode */}
      {state.builder.selectedElement.id === element.id &&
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

export default ScriptComponent
