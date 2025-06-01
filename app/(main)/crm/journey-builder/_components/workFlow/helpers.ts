import { Node } from "reactflow"

export const formatNodes = (journeyNodes: Node[]) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return journeyNodes.map((node: any) => {
    const baseData = {
      label: node.label,
      settings: node.settings,
      icon: node.icon
    }

    if (node.type === 'triggerNode') {
      return {
        ...node,
        data: {
          ...baseData,
          details: getNodeDetails(node.settings)
        }
      }
    } else if (node.type === 'actionNode') {
      return {
        ...node,
        data: {
          ...baseData,
          details: getNodeDetails(node.settings)
        }
      }
    } else if (node.type === 'ruleNode') {
      return {
        ...node,
        data: {
          ...baseData,
          details: getNodeDetails(node.settings)
        }
      }
    } else {
      return {
        ...node,
        data: baseData
      }
    }
  })
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getNodeDetails = (settings: any) => {
  if (settings.triggerType === 'tag_added_removed') {
    return `When tag is ${settings.tagAction}`
  }
  if (settings.actionType === 'send_email') {
    return `Subject: ${settings.subject}`
  }
  return ''
}
