'use client'
import { BuilderBtns } from '@/types/projectTypes'
import { BuilderAction } from './builder-actions'
import React, { Dispatch, createContext, useContext, useReducer } from 'react'
import { LandingPage } from '@prisma/client'
import { Editor } from 'grapesjs'

export type DeviceTypes = 'Desktop' | 'Mobile' | 'Tablet'

export type BuilderElement = {
  id: string
  styles: React.CSSProperties
  name: string
  type: BuilderBtns
  content:
    | BuilderElement[] // In case of nested elements
    | {
        href?: string
        innerText?: string
        src?: string
        headerLevel?: string // Added this line to support headerLevel
      }
}

export type Builder = {
  liveMode: boolean
  elements: BuilderElement[]
  selectedElement: BuilderElement
  device: DeviceTypes
  previewMode: boolean
  landingPageId: string
}

export type HistoryState = {
  history: Builder[]
  currentIndex: number
}

export type BuilderState = {
  builder: Builder
  history: HistoryState
}

const initialBuilderState: BuilderState['builder'] = {
  elements: [
    {
      content: [],
      id: '__body',
      name: 'Body',
      styles: {},
      type: '__body'
    }
  ],
  selectedElement: {
    id: '',
    content: [],
    name: '',
    styles: {},
    type: null
  },
  device: 'Desktop',
  previewMode: false,
  liveMode: false,
  landingPageId: ''
}

const initialHistoryState: HistoryState = {
  history: [initialBuilderState],
  currentIndex: 0
}

const initialState: BuilderState = {
  builder: initialBuilderState,
  history: initialHistoryState
}

// const LOCAL_STORAGE_KEY = 'builderState' //add local storage key

// // Helper function to save to localStorage
// const saveToLocalStorage = (state: BuilderState) => {
//   if (state.builder.landingPageId) {
//     localStorage.setItem(
//       `${LOCAL_STORAGE_KEY}-${state.builder.landingPageId}`,
//       JSON.stringify(state)
//     )
//   }
// }

// // Helper function to load from localStorage
// const loadFromLocalStorage = (landingPageId: string): BuilderState | null => {
//   const savedData = localStorage.getItem(
//     `${LOCAL_STORAGE_KEY}-${landingPageId}`
//   )
//   return savedData ? JSON.parse(savedData) : null
// }

// const LOCAL_STORAGE_KEY = 'builder_state'

// const saveToLocalStorage = (state: BuilderState) => {
//   if (typeof window !== 'undefined') {
//     localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state))
//   }
// }

// const loadFromLocalStorage = (): BuilderState | null => {
//   if (typeof window !== 'undefined') {
//     const storedState = localStorage.getItem(LOCAL_STORAGE_KEY)
//     if (storedState) {
//       return JSON.parse(storedState)
//     }
//   }
//   return null
// }

const addAnElement = (
  builderArray: BuilderElement[],
  action: BuilderAction
): BuilderElement[] => {
  if (action.type !== 'ADD_ELEMENT')
    throw Error(
      'You sent the wrong action type to the Add Element builder State'
    )
  return builderArray.map(item => {
    if (item.id === action.payload.containerId && Array.isArray(item.content)) {
      return {
        ...item,
        content: [...item.content, action.payload.elementDetails]
      }
    } else if (item.content && Array.isArray(item.content)) {
      return {
        ...item,
        content: addAnElement(item.content, action)
      }
    }
    return item
  })
}

const updateAnElement = (
  builderArray: BuilderElement[],
  action: BuilderAction
): BuilderElement[] => {
  if (action.type !== 'UPDATE_ELEMENT') {
    throw Error('You sent the wrong action type to the update Element State')
  }
  return builderArray.map(item => {
    if (item.id === action.payload.elementDetails.id) {
      return { ...item, ...action.payload.elementDetails }
    } else if (item.content && Array.isArray(item.content)) {
      return {
        ...item,
        content: updateAnElement(item.content, action)
      }
    }
    return item
  })
}

const deleteAnElement = (
  builderArray: BuilderElement[],
  action: BuilderAction
): BuilderElement[] => {
  if (action.type !== 'DELETE_ELEMENT')
    throw Error(
      'You sent the wrong action type to the Delete Element builder State'
    )
  return builderArray.filter(item => {
    if (item.id === action.payload.elementDetails.id) {
      return false
    } else if (item.content && Array.isArray(item.content)) {
      item.content = deleteAnElement(item.content, action)
    }
    return true
  })
}

const builderReducer = (
  state: BuilderState = initialState,
  action: BuilderAction
): BuilderState => {
  switch (action.type) {
    case 'ADD_ELEMENT': {
      const updatedBuilderState = {
        ...state.builder,
        elements: addAnElement(state.builder.elements, action)
      }
      // Update the history to include the entire updated BuilderState
      const updatedHistory = [
        ...state.history.history.slice(0, state.history.currentIndex + 1),
        { ...updatedBuilderState } // Save a copy of the updated state
      ]

      const newBuilderState = {
        ...state,
        builder: updatedBuilderState,
        history: {
          ...state.history,
          history: updatedHistory,
          currentIndex: updatedHistory.length - 1
        }
      }

      return newBuilderState
    }

    case 'UPDATE_ELEMENT': {
      // Perform your logic to update the element in the state
      const updatedElements = updateAnElement(state.builder.elements, action)

      const UpdatedElementIsSelected =
        state.builder.selectedElement.id === action.payload.elementDetails.id

      const updatedBuilderStateWithUpdate = {
        ...state.builder,
        elements: updatedElements,
        selectedElement: UpdatedElementIsSelected
          ? action.payload.elementDetails
          : {
              id: '',
              content: [],
              name: '',
              styles: {},
              type: null
            }
      }

      const updatedHistoryWithUpdate = [
        ...state.history.history.slice(0, state.history.currentIndex + 1),
        { ...updatedBuilderStateWithUpdate } // Save a copy of the updated state
      ]
      const updatedBuilder = {
        ...state,
        builder: updatedBuilderStateWithUpdate,
        history: {
          ...state.history,
          history: updatedHistoryWithUpdate,
          currentIndex: updatedHistoryWithUpdate.length - 1
        }
      }
      return updatedBuilder
    }

    case 'DELETE_ELEMENT': {
      const updatedElementsAfterDelete = deleteAnElement(
        state.builder.elements,
        action
      )
      const updatedBuilderStateAfterDelete = {
        ...state.builder,
        elements: updatedElementsAfterDelete
      }
      const updatedHistoryAfterDelete = [
        ...state.history.history.slice(0, state.history.currentIndex + 1),
        { ...updatedBuilderStateAfterDelete }
      ]

      const deletedState = {
        ...state,
        builder: updatedBuilderStateAfterDelete,
        history: {
          ...state.history,
          history: updatedHistoryAfterDelete,
          currentIndex: updatedHistoryAfterDelete.length - 1
        }
      }
      return deletedState
    }

    case 'CHANGE_CLICKED_ELEMENT': {
      const clickedState = {
        ...state,
        builder: {
          ...state.builder,
          selectedElement: action.payload.elementDetails || {
            id: '',
            content: [],
            name: '',
            styles: {},
            type: null
          }
        },
        history: {
          ...state.history,
          history: [
            ...state.history.history.slice(0, state.history.currentIndex + 1),
            { ...state.builder }
          ],
          currentIndex: state.history.currentIndex + 1
        }
      }
      return clickedState
    }

    case 'CHANGE_DEVICE': {
      const changedDeviceState = {
        ...state,
        builder: {
          ...state.builder,
          device: action.payload.device
        }
      }
      return changedDeviceState
    }

    case 'TOGGLE_PREVIEW_MODE': {
      const toggleState = {
        ...state,
        builder: {
          ...state.builder,
          previewMode: !state.builder.previewMode
        }
      }
      return toggleState
    }

    case 'TOGGLE_LIVE_MODE': {
      const toggleLiveMode: BuilderState = {
        ...state,
        builder: {
          ...state.builder,
          liveMode: action.payload
            ? action.payload.value
            : !state.builder.liveMode
        }
      }
      return toggleLiveMode
    }

    case 'REDO':
      if (state.history.currentIndex < state.history.history.length - 1) {
        const nextIndex = state.history.currentIndex + 1
        const nextBuilderState = { ...state.history.history[nextIndex] }
        const redoState = {
          ...state,
          builder: nextBuilderState,
          history: {
            ...state.history,
            currentIndex: nextIndex
          }
        }
        return redoState
      }
      return state

    case 'UNDO':
      if (state.history.currentIndex > 0) {
        const prevIndex = state.history.currentIndex - 1
        const prevBuilderState = { ...state.history.history[prevIndex] }
        const undoState = {
          ...state,
          builder: prevBuilderState,
          history: {
            ...state.history,
            currentIndex: prevIndex
          }
        }
        return undoState
      }
      return state

    // case 'LOAD_LOCALSTORAGE':
    //   const dataFromStorage = localStorage.getItem(action.payload.landingPageId)
    //   if (dataFromStorage) return JSON.parse(dataFromStorage)
    //   else return state

    case 'LOAD_DATA':
      return {
        ...initialState,
        builder: {
          ...initialState.builder,
          elements: action.payload.elements || initialBuilderState.elements,
          liveMode: !!action.payload.withLive
        }
      }

    case 'SET_LANDINGPAGE_ID': {
      const { landingPageId } = action.payload
      const updatedBuilderStateWithLandingPageId = {
        ...state.builder,
        landingPageId
      }

      const updatedHistoryWithLandingPageId = [
        ...state.history.history.slice(0, state.history.currentIndex + 1),
        { ...updatedBuilderStateWithLandingPageId }
      ]

      const landingPageIdState = {
        ...state,
        builder: updatedBuilderStateWithLandingPageId,
        history: {
          ...state.history,
          history: updatedHistoryWithLandingPageId,
          currentIndex: updatedHistoryWithLandingPageId.length - 1
        }
      }
      return landingPageIdState
    }

    default:
      return state
  }
}

export type BuilderContextData = {
  device: DeviceTypes
  previewMode: boolean
  setPreviewMode: (previewMode: boolean) => void
  setDevice: (device: DeviceTypes) => void
}

export const BuilderContext = createContext<{
  state: BuilderState
  dispatch: Dispatch<BuilderAction>
  subaccountId: string
  landingId: string
  pageDetails: LandingPage | null
  editor?: Editor | null
}>({
  state: initialState,
  dispatch: () => undefined,
  subaccountId: '',
  landingId: '',
  pageDetails: null,
  editor: null
})

type BuilderProps = {
  children: React.ReactNode
  subaccountId: string
  landingId: string
  pageDetails: LandingPage
  // pageDetails: LandingPage | null // Make it nullable
}

const BuilderProvider = (props: BuilderProps) => {
  const [state, dispatch] = useReducer(builderReducer, initialState)

  return (
    <BuilderContext.Provider
      value={{
        state,
        dispatch,
        subaccountId: props.subaccountId,
        landingId: props.landingId,
        pageDetails: props.pageDetails
      }}
    >
      {props.children}
    </BuilderContext.Provider>
  )
}

export const useBuilder = () => {
  const context = useContext(BuilderContext)
  if (!context) {
    throw new Error('useBuilder Hook must be used within the builder Provider')
  }
  return context
}

export default BuilderProvider
