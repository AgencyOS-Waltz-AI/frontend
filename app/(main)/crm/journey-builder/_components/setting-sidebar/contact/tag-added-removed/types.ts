import { FilterGroup } from '../../modals/contact-filters/types'
import { ITag } from '@/hooks/business-logic-hooks/useTags'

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

export interface FilterSectionProps {
  settings: TagSettings
  onTagChange: (tagId: string) => void
  onActionChange: (action: 'added' | 'removed') => void
  tags: ITag[]
  isLoading: boolean
  nodeId: string
  isFiltersModalOpen: boolean
  setIsFiltersModalOpen: (value: boolean) => void
  onFiltersApply: (filters: FilterGroup[]) => void
}
