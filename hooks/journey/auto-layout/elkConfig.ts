import { SpacingConfig } from './types'

export const defaultSpacing: SpacingConfig = {
  rankdir: 'TB',
  ranksep: 150,
  nodesep: 400,
  marginx: 100,
  marginy: 100,
  nodeWidth: 400,
  exitWidth: 120,
  branchSeparation: 400
}

export const createElkConfig = (
  spacing: SpacingConfig,
  additionalProps = {}
) => ({
  'elk.algorithm': 'layered',
  'elk.direction': 'DOWN',
  'elk.spacing.nodeNode': spacing.branchSeparation.toString(),
  'elk.layered.spacing.nodeNodeBetweenLayers': spacing.ranksep.toString(),
  'elk.layered.crossingMinimization.strategy': 'LAYER_SWEEP',
  'elk.layered.nodePlacement.strategy': 'NETWORK_SIMPLEX',
  'elk.layered.nodePlacement.favorStraightEdges': true,
  'elk.layered.considerModelOrder.strategy': 'NODES_AND_EDGES',
  ...additionalProps
})
