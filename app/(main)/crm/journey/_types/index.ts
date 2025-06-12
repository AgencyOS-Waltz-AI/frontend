export interface Edge {
  id: string
  type: string
  source: string
  target: string
}

export interface Steps {
  name: string
  edges: Edge[]
  nodes: Node[]
  metadata: {
    status: string
    version: string
    createdAt: string
  }
}

export interface Journey {
  id: string
  name: string
  status: 'ACTIVE' | 'DRAFTED'
  createdAt: string
  updatedAt: string
  startedCount: number
  completedCount: number
  activeCount: number
  startedAt: string | null
  steps: Steps | null
  initialTriggers: string[]
}

export interface JourneyResponse {
  data: Journey[]
  meta: {
    total: number
    current_page: number
    limit: number
    total_pages: number
  }
}

export interface GetJourneysParams {
  page?: number
  items_per_page?: number
  name?: string
  status?: string
}
