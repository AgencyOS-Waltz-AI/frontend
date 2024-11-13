'use client'
import Button from '@/components/ui/Button'
import { getLandingPageDetails } from '@/lib/queries'
import { useBuilder } from '@/providers/builder/builder-provider'
import clsx from 'clsx'
import { EyeOff } from 'lucide-react'
import React, { useEffect } from 'react'
import Recursive from './landing-builder-components/recursive'

type Props = { landingPageId: string; liveMode?: boolean }

const LandingBuilder = ({ landingPageId, liveMode }: Props) => {
  const { dispatch, state } = useBuilder()

  useEffect(() => {
    if (liveMode) {
      dispatch({
        type: 'TOGGLE_LIVE_MODE',
        payload: { value: true }
      })
    }
  }, [liveMode, dispatch]) // }, [liveMode])

  //CHALLENGE: I want to make this more performant
  useEffect(() => {
    const fetchData = async () => {
      const response = await getLandingPageDetails(landingPageId)
      if (!response) return

      dispatch({
        type: 'LOAD_DATA',
        payload: {
          elements: response.content ? JSON.parse(response?.content) : '',
          withLive: !!liveMode
        }
      })
    }
    fetchData()
    // }, [landingPageId])
  }, [landingPageId, liveMode, dispatch])

  const handleClick = () => {
    dispatch({
      type: 'CHANGE_CLICKED_ELEMENT',
      payload: {}
    })
  }

  const handleUnpreview = () => {
    dispatch({ type: 'TOGGLE_PREVIEW_MODE' })
    dispatch({ type: 'TOGGLE_LIVE_MODE' })
  }
  return (
    <div
      data-testid='landing-builder'
      className={clsx(
        'use-automation-zoom-in ml-[320px] mr-[320px] h-full overflow-scroll rounded-md bg-background pb-14 transition-all',
        {
          // '!mr-0 !p-0':
          '!mx-0 !p-0':
            state.builder.previewMode === true ||
            state.builder.liveMode === true,
          '!w-[850px]': state.builder.device === 'Tablet',
          '!w-[420px]': state.builder.device === 'Mobile',
          'w-full': state.builder.device === 'Desktop'
        }
      )}
      onClick={handleClick}
    >
      {state.builder.previewMode && state.builder.liveMode && (
        <Button
          variant={'ghost'}
          size={'icon'}
          className='fixed left-0 top-0 z-[100] h-6 w-6 bg-slate-600 p-[2px]'
          onClick={handleUnpreview}
        >
          <EyeOff />
        </Button>
      )}
      {Array.isArray(state.builder.elements) &&
        state.builder.elements.map(childElement => (
          <Recursive
            key={childElement.id}
            element={childElement}
            data-testid={`element-${childElement.type}-${childElement.id}`}
          />
        ))}
    </div>
  )
}

export default LandingBuilder

// My version of more effective approach, needs testing
// 'use client'
// import Button from '@/components/ui/Button'
// import { getLandingPageDetails } from '@/lib/queries'
// import { useBuilder } from '@/providers/builder/builder-provider'
// import clsx from 'clsx'
// import { EyeOff } from 'lucide-react'
// import React, { useEffect, useCallback, useMemo } from 'react'
// import Recursive from './landing-builder-components/recursive'

// type Props = { landingPageId: string; liveMode?: boolean }

// const LandingBuilder = ({ landingPageId, liveMode }: Props) => {
//   const { dispatch, state } = useBuilder()

//   useEffect(() => {
//     if (liveMode) {
//       dispatch({
//         type: 'TOGGLE_LIVE_MODE',
//         payload: { value: true }
//       })
//     }
//   }, [liveMode])

//   const fetchData = useCallback(async () => {
//     const response = await getLandingPageDetails(landingPageId)
//     if (!response) return

//     dispatch({
//       type: 'LOAD_DATA',
//       payload: {
//         elements: response.content ? JSON.parse(response?.content) : '',
//         withLive: !!liveMode
//       }
//     })
//   }, [landingPageId, liveMode])

//   useEffect(() => {
//     fetchData()
//   }, [fetchData])

//   const handleClick = useCallback(() => {
//     dispatch({
//       type: 'CHANGE_CLICKED_ELEMENT',
//       payload: {}
//     })
//   }, [dispatch])

//   const handleUnpreview = useCallback(() => {
//     dispatch({ type: 'TOGGLE_PREVIEW_MODE' })
//     dispatch({ type: 'TOGGLE_LIVE_MODE' })
//   }, [dispatch])

//   const renderedElements = useMemo(
//     () =>
//       Array.isArray(state.builder.elements) &&
//       state.builder.elements.map(childElement => (
//         <Recursive key={childElement.id} element={childElement} />
//       )),
//     [state.builder.elements]
//   )

//   return (
//     <div
//       className={clsx(
//         'use-automation-zoom-in ml-[320px] mr-[320px] h-full overflow-scroll rounded-md bg-background pb-12 transition-all',
//         {
//           '!mx-0 !p-0': state.builder.previewMode || state.builder.liveMode,
//           '!w-[850px]': state.builder.device === 'Tablet',
//           '!w-[420px]': state.builder.device === 'Mobile',
//           'w-full': state.builder.device === 'Desktop'
//         }
//       )}
//       onClick={handleClick}
//     >
//       {state.builder.previewMode && state.builder.liveMode && (
//         <Button
//           variant={'ghost'}
//           size={'icon'}
//           className='fixed left-0 top-0 z-[100] h-6 w-6 bg-slate-600 p-[2px]'
//           onClick={handleUnpreview}
//         >
//           <EyeOff />
//         </Button>
//       )}
//       {renderedElements}
//     </div>
//   )
// }

// export default React.memo(LandingBuilder) // Use React.memo to prevent unnecessary re-renders
