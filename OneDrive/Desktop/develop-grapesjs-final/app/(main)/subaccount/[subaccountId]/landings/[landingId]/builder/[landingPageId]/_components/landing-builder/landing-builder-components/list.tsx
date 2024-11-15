import React, { useState, useRef, useEffect } from 'react'
import { Badge } from '@/components/ui/badge'
import { Trash } from 'lucide-react'
import clsx from 'clsx'
import { v4 } from 'uuid'
import {
  BuilderElement,
  useBuilder
} from '@/providers/builder/builder-provider'
import { BuilderBtns } from '@/types/projectTypes'
import { inter } from '@/app/fonts'

type Props = {
  element: BuilderElement
}

const ListComponent = (props: Props) => {
  const { dispatch, state } = useBuilder()
  const [editItemId, setEditItemId] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const listContent: BuilderElement[] = Array.isArray(props.element.content)
    ? props.element.content
    : []

  // Ensure default list item is created if none exists
  useEffect(() => {
    if (listContent.length === 0) {
      const defaultItem: BuilderElement = {
        id: v4(),
        content: { innerText: '' },
        name: 'ListItem',
        styles: {},
        type: 'listItem' as BuilderBtns
      }

      dispatch({
        type: 'UPDATE_ELEMENT',
        payload: {
          elementDetails: {
            ...props.element,
            content: [defaultItem]
          }
        }
      })
    }
  }, [listContent.length, dispatch, props.element])

  // Add new item on 'Enter' keypress
  const handleKeyPress = (e: React.KeyboardEvent, itemId: string) => {
    if (e.key === 'Enter' && editItemId === itemId) {
      const newItem: BuilderElement = {
        id: v4(),
        content: { innerText: '' },
        name: 'ListItem',
        styles: {},
        type: 'listItem' as BuilderBtns
      }

      dispatch({
        type: 'UPDATE_ELEMENT',
        payload: {
          elementDetails: {
            ...props.element,
            content: [...listContent, newItem]
          }
        }
      })

      setEditItemId(newItem.id)
      e.preventDefault()
    }
  }

  // Delete individual list item
  const handleDeleteItem = (itemId: string) => {
    const updatedContent = listContent.filter(
      (item: BuilderElement) => item.id !== itemId
    )
    dispatch({
      type: 'UPDATE_ELEMENT',
      payload: {
        elementDetails: {
          ...props.element,
          content: updatedContent
        }
      }
    })
  }

  // Delete the entire list component
  const handleDeleteElement = () => {
    dispatch({
      type: 'DELETE_ELEMENT',
      payload: { elementDetails: props.element }
    })
  }

  // Update item content
  const handleTextChange = (itemId: string, newText: string) => {
    const updatedContent = listContent.map((item: BuilderElement) => {
      if (item.id === itemId && !Array.isArray(item.content)) {
        return {
          ...item,
          content: { ...item.content, innerText: newText }
        }
      }
      return item
    })

    dispatch({
      type: 'UPDATE_ELEMENT',
      payload: {
        elementDetails: {
          ...props.element,
          content: updatedContent
        }
      }
    })
  }

  // Enable editing on item click
  const handleItemClick = (itemId: string) => {
    setEditItemId(itemId)
  }

  const styles = props.element.styles

  const isLiveMode = state.builder.liveMode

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
      data-testid={`list-component-${props.element.id}`}
      // style={styles}
      style={{
        ...styles,
        ...(styles.backgroundImage
          ? {
              background: `url(${styles.backgroundImage}) center/cover no-repeat`
            }
          : {})
      }}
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
      {/* Badge for list name (hidden in live mode) */}
      {state.builder.selectedElement.id === props.element.id &&
        !state.builder.liveMode && (
          <Badge
            className={clsx(
              'absolute -left-[1px] -top-[23px] rounded-none rounded-t-lg',
              inter.className
            )}
          >
            {props.element.name}
          </Badge>
        )}
      {listContent.length > 0 && (
        <ul
          className='list-inside'
          style={{
            listStyleType: props.element.styles.listStyleType || 'disc'
          }}
        >
          {listContent.map((item: BuilderElement) => {
            const itemText = !Array.isArray(item.content)
              ? item.content?.innerText
              : ''

            // Do not render the item if it is empty in live mode
            if (isLiveMode && !itemText) {
              return null
            }

            return (
              <li
                key={item.id}
                className='relative mb-2 flex items-center space-x-2'
              >
                {/* Trash icon for item deletion */}
                {state.builder.selectedElement.id === props.element.id &&
                  !isLiveMode && (
                    <Trash
                      className='cursor-pointer text-gray-500 hover:text-red-600'
                      size={16}
                      onClick={() => handleDeleteItem(item.id)}
                    />
                  )}

                {/* List-style bullet */}
                <span
                  className='list-item'
                  style={{
                    listStyleType: props.element.styles.listStyleType || 'disc'
                  }}
                />

                {/* Editable text input for list items */}
                {!isLiveMode && editItemId === item.id ? (
                  <input
                    className='flex-grow border-b border-gray-400 outline-none'
                    type='text'
                    value={itemText}
                    onChange={e => handleTextChange(item.id, e.target.value)}
                    onBlur={() => setEditItemId(null)}
                    onKeyDown={e => handleKeyPress(e, item.id)}
                    ref={inputRef}
                    autoFocus
                    placeholder='Add new item'
                  />
                ) : (
                  <span
                    onClick={() => handleItemClick(item.id)}
                    className={clsx(
                      'cursor-text',
                      !itemText && 'text-gray-400' // Placeholder style
                    )}
                  >
                    {itemText || (!isLiveMode && 'Add new item')}
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      )}
      {/* Delete entire list */}
      {state.builder.selectedElement.id === props.element.id && !isLiveMode && (
        <div className='absolute -right-[1px] -top-[25px] rounded-none rounded-t-lg bg-primary px-2.5 py-1 text-xs font-bold'>
          <Trash
            className='cursor-pointer text-white'
            size={16}
            onClick={handleDeleteElement}
          />
        </div>
      )}
    </div>
  )
}

export default ListComponent
