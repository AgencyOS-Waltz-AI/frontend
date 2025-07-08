export interface IConnectionItem {
  id: string
  slug?: string
  icon: React.ReactNode
  name: string
  description: string
  screenshots: string[]
  pricing: string
  contact: {
    website: string
    email: string
  }
}

export interface IProps {
  params: { id: string }
}

// Type for status state
export interface IStatusState {
  connecting: boolean
  fetching: boolean
  error: string | null
  disconnecting: boolean
  connected: boolean
}

// Type for image status state
export interface IImageStatusState {
  loaded: Set<number>
  failed: Set<number>
}

// Type for API response from getConferencing
export interface IGetConferencingResponse {
  data?: {
    data: IConferencingItem[]
  }
}
