export interface SpacingConfig {
  rankdir: string
  ranksep: number
  nodesep: number
  marginx: number
  marginy: number
  nodeWidth: number
  exitWidth: number
  branchSeparation: number
}

export interface NodeConnection {
  nodeId: string
  nodeType: string
  label: string
  connections: {
    yes?: string
    no?: string
    a?: string
    b?: string
    next?: string
  }
  children?: NodeConnection[]
}

export interface ElkNode {
  id: string
  width: number
  height: number
  ports?: Array<{
    id: string
    properties: {
      'port.side': string
      'port.constraints': string
    }
  }>
  properties?: {
    portConstraints: string
  }
}

export interface ElkEdge {
  id: string
  sources: string[]
  targets: string[]
  properties?: {
    'elk.layered.priority': number
  }
}
