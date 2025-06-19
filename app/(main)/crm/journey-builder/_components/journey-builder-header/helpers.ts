import { Node } from 'reactflow'

export function getUnsavedNodeIds(
  savedNodes: Node[] = [],
  currentNodes: Node[] = []
): string[] {
  const savedNodeIds = savedNodes.map(n => n.id)
  return currentNodes.filter(n => !savedNodeIds.includes(n.id)).map(n => n.id)
}

export function hasUnsavedNodeChanges(
  savedNodes: Node[] = [],
  currentNodes: Node[] = []
): boolean {
  const savedNodeIds = savedNodes.map(n => n.id).sort()
  const currentNodeIds = currentNodes.map(n => n.id).sort()
  if (savedNodeIds.length === 0 && currentNodeIds.length > 0) return true
  if (savedNodeIds.length !== currentNodeIds.length) return true
  for (let i = 0; i < savedNodeIds.length; i++) {
    if (savedNodeIds[i] !== currentNodeIds[i]) return true
  }
  return false
}
