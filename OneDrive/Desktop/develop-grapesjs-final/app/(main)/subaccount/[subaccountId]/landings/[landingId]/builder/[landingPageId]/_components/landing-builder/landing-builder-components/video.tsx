// 'use client'
// import { Badge } from '@/components/ui/badge'
// import { BuilderBtns } from '@/types/projectTypes'
// import {
//   BuilderElement,
//   useBuilder
// } from '@/providers/builder/builder-provider'
// import clsx from 'clsx'
// import { Trash } from 'lucide-react'
// import React from 'react'

// type Props = {
//   element: BuilderElement
// }

// const VideoComponent = (props: Props) => {
//   const { dispatch, state } = useBuilder()
//   const styles = props.element.styles

//   const handleDragStart = (e: React.DragEvent, type: BuilderBtns) => {
//     if (type === null) return
//     e.dataTransfer.setData('componentType', type)
//   }

//   const handleOnClick = (e: React.MouseEvent) => {
//     e.stopPropagation()
//     dispatch({
//       type: 'CHANGE_CLICKED_ELEMENT',
//       payload: {
//         elementDetails: props.element
//       }
//     })
//   }

//   const handleDeleteElement = () => {
//     dispatch({
//       type: 'DELETE_ELEMENT',
//       payload: { elementDetails: props.element }
//     })
//   }

//   return (
//     <div
//         style={{
//         ...styles,
//         ...(styles.backgroundImage ? { background: `url(${styles.backgroundImage}) center/cover no-repeat` } : {})
//       }}
//       draggable
//       onDragStart={e => handleDragStart(e, 'video')}
//       onClick={handleOnClick}
//       className={clsx(
//         'relative m-[5px] flex w-full items-center justify-center p-[2px] text-[16px] transition-all',
//         {
//           '!border-blue-500':
//             state.builder.selectedElement.id === props.element.id,
//           '!border-solid':
//             state.builder.selectedElement.id === props.element.id,
//           'border-[1px] border-dashed border-slate-300': !state.builder.liveMode
//         }
//       )}
//     >
//       {state.builder.selectedElement.id === props.element.id &&
//         !state.builder.liveMode && (
//           <Badge className='absolute -left-[1px] -top-[23px] rounded-none rounded-t-lg'>
//             {state.builder.selectedElement.name}
//           </Badge>
//         )}

//       {!Array.isArray(props.element.content) && (
//         <iframe
//           width={props.element.styles.width || '560'}
//           height={props.element.styles.height || '315'}
//           // src={props.element.content.src}
//           src={
//             props.element.content?.src ||
//             'https://www.youtube.com/embed/dQw4w9WgXcQ'
//           }
//           title='YouTube video player'
//           allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
//         />
//       )}

//       {state.builder.selectedElement.id === props.element.id &&
//         !state.builder.liveMode && (
//           <div className='absolute -right-[1px] -top-[25px] rounded-none rounded-t-lg bg-primary px-2.5 py-1 text-xs font-bold !text-white'>
//             <Trash
//               className='cursor-pointer'
//               size={16}
//               onClick={handleDeleteElement}
//             />
//           </div>
//         )}
//     </div>
//   )
// }

// export default VideoComponent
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

type Props = {
  element: BuilderElement
}

// Helper function to extract YouTube video ID and return an embedded URL
const getYouTubeEmbedUrl = (url: string): string | null => {
  // Check if the URL is already an embedded YouTube link
  if (url.includes('/embed/')) return url

  // Regex to match YouTube video ID in regular URL formats
  const videoIdMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?]+)/
  )
  return videoIdMatch
    ? `https://www.youtube.com/embed/${videoIdMatch[1]}`
    : null
}

const VideoComponent = (props: Props) => {
  const { dispatch, state } = useBuilder()
  const styles = props.element.styles || {}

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

  // Safely access and provide a fallback for `src`
  const videoSrc =
    props.element.content &&
    typeof props.element.content === 'object' &&
    'src' in props.element.content
      ? getYouTubeEmbedUrl(props.element.content.src || '') || 'invalid'
      : 'https://www.youtube.com/embed/dQw4w9WgXcQ' // Default fallback if `src` is missing

  return (
    <div
      data-testid={`video-component-${props.element.id}`}
      style={{
        ...styles,
        ...(styles.backgroundImage
          ? {
              background: `url(${styles.backgroundImage}) center/cover no-repeat`
            }
          : {})
      }}
      draggable
      onDragStart={e => handleDragStart(e, 'video')}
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
          <Badge className='absolute -left-[1px] -top-[23px] rounded-none rounded-t-lg'>
            {state.builder.selectedElement.name}
          </Badge>
        )}

      {!Array.isArray(props.element.content) && videoSrc !== 'invalid' ? (
        <iframe
          width={props.element.styles?.width || '560'}
          height={props.element.styles?.height || '315'}
          src={videoSrc}
          title='YouTube video player'
          allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
        />
      ) : (
        <div className='text-muted-foreground'>
          {/* UX behavior for invalid/non-YouTube URL */}
          {videoSrc === 'invalid'
            ? 'Unsupported video URL'
            : 'No video source provided'}
        </div>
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

export default VideoComponent
