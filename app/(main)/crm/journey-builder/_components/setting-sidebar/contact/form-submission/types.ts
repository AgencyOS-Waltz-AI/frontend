import { FilterGroup } from '../../modals/contact-filters/types'

export interface FormSubmissionSettings {
  type: 'form_submission'
  formId: string
  filterGroups?: FilterGroup[]
}

export interface FormSubmissionConfigProps {
  nodeId: string
  initialSettings?: FormSubmissionSettings
  onClose: () => void
}