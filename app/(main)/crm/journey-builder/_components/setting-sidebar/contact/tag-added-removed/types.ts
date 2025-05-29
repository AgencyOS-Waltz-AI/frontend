import { FilterGroup } from '../../modals/contact-filters/types'

export interface TagSettings {
  type: 'tag_added_removed'
  tagId: string
  action: 'added' | 'removed'
  filterGroups?: FilterGroup[]
}

export interface TagAddedRemovedConfigProps {
  nodeId: string
  initialSettings?: TagSettings
  onClose: () => void
}
