export type JourneyStatus = 'Active' | 'Paused' | 'Inactive'

export interface JourneyStats {
  started: number
  inProgress: number
  completed: number
}

export interface Journey {
  id: string
  title: string
  startDate: string
  status: JourneyStatus
  stats: JourneyStats
}

export type JourneyModalType =
  | 'activate'
  | 'pause'
  | 'deactivate'
  | 'editName'
  | null
