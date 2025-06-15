import { NodeSettings } from '@/types/journeyNodeConfigs'
import { Node, Edge } from 'reactflow'

export interface JourneyData {
  id: string
  name: string
  status: string
  startedAt: string | null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  steps: any | null
  initialTriggers: string[]
  createdAt: string
  updatedAt: string
}

export interface JourneyNode {
  id: string
  type: string
  label: string
  nodeType?: string
  position: {
    x: number
    y: number
  }
  settings: NodeSettings
  next: {
    [key: string]: string
  }
}

export interface JourneyEdge {
  id: string
  source: string
  target: string
  type: string
}

export interface JourneyPayload {
  id: string
  name: string
  description: string
  status: string
  steps: {
    nodes: JourneyNode[]
    edges: JourneyEdge[]
  }
  initialTriggers: string[]
}

export type PrepareJourneyPayload = (
  nodes: Node[],
  edges: Edge[],
  journeyId: string,
  journeyName: string
) => JourneyPayload
