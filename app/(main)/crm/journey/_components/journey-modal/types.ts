export type JourneyModalType =
  | 'activate'
  | 'pause'
  | 'deactivate'
  | 'editName'
  | null

export interface ModalContentProps {
  type: JourneyModalType
  onClose: () => void
  source?: 'journeyPage' | 'journeyBuilder'
  journeyId?: string
  currentName?: string
}

export interface JourneyNode {
  id: string
  type: string
  label: string
  position: { x: number; y: number }
  settings: {
    nodeId: string
    nodeType: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any
  }
  next: { [key: string]: string }
}

export interface JourneyData {
  id: string
  name: string
  description: string
  status: string
  createdAt: string
  updatedAt: string
  flow: {
    nodes: JourneyNode[]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    edges: any[]
  }
}
