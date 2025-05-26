import { Node } from 'reactflow'
import { VERTICAL_GAP, TRIGGER_PLACEHOLDER_ID } from './constants'

export const createTriggerPlaceholder = (position: { x: number; y: number }): Node => ({
  id: TRIGGER_PLACEHOLDER_ID,
  type: 'triggerNode',
  position: {
    x: position.x,
    y: position.y - VERTICAL_GAP
  },
  data: {
    label: 'Add trigger here',
    isPlaceholder: true
  },
  style: {
    width: 400,
    height: 100,
    borderRadius: 12,
    backgroundColor: 'rgba(224, 231, 255, 0.7)',
    border: '2px dashed #3b82f6',
    color: '#3b82f6',
    fontSize: '32px',
    fontWeight: 'normal',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'none'
  }
})

export const createExitNodes = (position: { x: number; y: number }) => ({
  yesExitNode: {
    id: `exit-yes-${Date.now()}`,
    type: 'exitNode',
    position: {
      x: position.x - 220,
      y: position.y + VERTICAL_GAP
    },
    data: { label: 'Exit' }
  },
  noExitNode: {
    id: `exit-no-${Date.now()}`,
    type: 'exitNode',
    position: {
      x: position.x + 220,
      y: position.y + VERTICAL_GAP
    },
    data: { label: 'Exit' }
  }
})