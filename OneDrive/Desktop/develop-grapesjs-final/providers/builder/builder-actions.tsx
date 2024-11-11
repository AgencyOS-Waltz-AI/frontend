import { DeviceTypes, BuilderElement } from './builder-provider'

export type BuilderAction =
  | {
      type: 'ADD_ELEMENT'
      payload: {
        containerId: string
        elementDetails: BuilderElement
      }
    }
  | {
      type: 'UPDATE_ELEMENT'
      payload: {
        elementDetails: BuilderElement
      }
    }
  | {
      type: 'DELETE_ELEMENT'
      payload: {
        elementDetails: BuilderElement
      }
    }
  | {
      type: 'CHANGE_CLICKED_ELEMENT'
      payload: {
        elementDetails?:
          | BuilderElement
          | {
              id: ''
              content: []
              name: ''
              // eslint-disable-next-line @typescript-eslint/no-empty-object-type
              styles: {}
              type: null
            }
      }
    }
  | {
      type: 'CHANGE_DEVICE'
      payload: {
        device: DeviceTypes
      }
    }
  | {
      type: 'TOGGLE_PREVIEW_MODE'
    }
  | {
      type: 'TOGGLE_LIVE_MODE'
      payload?: {
        value: boolean
      }
    }
  | { type: 'REDO' }
  | { type: 'UNDO' }
  // | {
  //     type: 'LOAD_LOCALSTORAGE'
  //     payload: {
  //       landingPageId: string
  //     }
  //   }
  | {
      type: 'LOAD_DATA'
      payload: {
        elements: BuilderElement[]
        withLive: boolean
      }
    }
  | {
      type: 'SET_LANDINGPAGE_ID'
      payload: {
        landingPageId: string
      }
    }
