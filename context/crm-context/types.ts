
import type React from "react"
import type { Lead } from "@/hooks/business-logic-hooks/useLeads"
import { ICustomField } from "@/hooks/business-logic-hooks/useCustomFields"

export type FieldType = "text" | "dateTime" | "dateRange" | "number" | "location" | "link" | "image"

export interface AddFieldFormData {
  fieldId:string,
  fieldType: FieldType
  fieldName: string
  fieldLabel: string
  fieldPlaceholder: string
  createdMethod:string
  description:string
  isActive:boolean
  validation:any

}

export enum TemplateBuildType {
  SCRATCH = "SCRATCH",
  AI_COPILOT = "AI_COPILOT",
  PRE_BUILT = "PRE_BUILT",
}

export type TemplateType = `${TemplateBuildType}`

export interface DatePickerState {
  dateRange: {
    startDate: Date
    endDate: Date
    key: string
  }[]
  timeFrom: string | null
  timeTo: string | null
  isApplyFilter?: boolean
}

export interface Tag {
  id: string
  name: string
  leadsCount?: number
}

// Import related types
export type ImportStep = "upload" | "map" | "preview"

export interface ColumnMapping {
  columnName: string
  sampleData: string
  mappedTo: string | null
  status: "unmapped" | "mapped" | "skipped"
}

export interface ImportState {
  isTableLoading: boolean
  currentStep: ImportStep
  file: File | null
  importOption: "new" | "existing"
  error: string | null
  columnMappings: ColumnMapping[]
  isImporting: boolean
}

export type FilterItem = {
  column: string
  operator: string
  value: string | string[] | Date[] 
}

export interface CRMState {
  pageType: string,
  columnVisibility: Record<string, boolean>
  isTableLoading: boolean 
  isFilterLoading: boolean;
  isLoadingLeadsTable: boolean;
  leadsPaginationMeta: LeadsMetaData;
  leadsFilters: FilterItem[];
  leads: Lead[]
  isAddingContact: boolean
  isAddingField: boolean
  customFields: AddFieldFormData[]
  crm_columns_selected: KeywordFilter[]
  selected_columns: string[]
  temp_column_selected: { [key: string]: KeywordFilter }
  isCompaignTypeModal: boolean
  isSelectCompaignTemplateModal: boolean
  isCompaignCreateModal: boolean
  isStartCompaignModal: boolean
  isSuccessCompaignModal: boolean
  isDetailCompaignScreen: boolean
  isImportDataModal: boolean
  createCampaignTemplateType: TemplateType
  fieldToEdit: AddFieldFormData | null,
  isAddingCustomFieldModal: boolean
  isAddingTagModal: boolean
  datePicker: DatePickerState
  isContatProfileDetail?: Lead
  selectedTags: Tag[]
  isShowingCopilotSidebar: boolean
  exportData: boolean
  isShowingTemplateNameModal: boolean
  fromTempalatePage: boolean
  templateName: string
  isShowingCampaignTagModal: boolean
  isCampaTagTypeModal: string
  campaignIncludedTags: Tag[]
  campaignExcludedTags: Tag[]
  tags_list: Tag[]
  custom_fields: CustomField[]
  isShowingCampaignDeleteModal: boolean
  isShowingCampaignRenameModal: boolean
  isShowingTemplateDeleteModal: boolean
  isShowingTemplateRenameModal: boolean
  isIntitalDateFilter: boolean
  tempStoreRename: string
  exportInProgress: boolean
  exportSuccess: boolean
  exportError: string | null
  isLoadingBuilder: boolean

}

export interface KeywordFilter {
  column: string
  key: string
  value: string
  filter: string
}


export type SortOrder = 'asc' | 'desc'

export type LeadsMetaData = {
  current_page: number
  limit: number
  sort_by: string
  sort_order: SortOrder
  total: number
  total_pages: number
}

export type CRMAction =
  | { type: 'SET_PAGE_TYPE'; payload: string }
  | { type: 'SET_COLUMN_VISIBILITY'; payload: Record<string, boolean> }
  | { type: 'SET_TABLE_LOADING'; payload: boolean }
  | { type: 'SET_FILTER_LOADING'; payload: boolean }
  | { type: 'SET_LEADS'; payload: Lead[] }  // Add this
  | { type: "SET_IS_ADDING_CONTACT"; payload: boolean }
  | { type: "SET_IS_ADDING_FIELD"; payload: boolean }
  | { type: "SET_LEADS_FILTERS"; payload: FilterItem[] }
  | { type: "SET_LEADS_PAGINATION_META"; payload: LeadsMetaData }
  | { type: "SET_IS_LOADING_LEADS_TABLE"; payload: boolean }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  | { type: "ADD_CONTACT"; payload: any }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  | { type: "ADD_FIELD"; payload: AddFieldFormData }
  | {
      type: "CRM_FILTERS"
      payload: {
        crm_columns_selected: KeywordFilter[]
        selected_columns: string[]
      }
    }
  | { type: "SET_COMPAIGN_TYPE_MODAL"; payload: boolean }
  | { type: "SET_IMPORT_DATA_MODAL"; payload: boolean }
  | { type: "SET_IS_COMPAIGN_CREATE_MODAL"; payload: boolean }
  | { type: "SET_COMPAIGN_TEMPLATE_MODAL"; payload: boolean }
  | { type: "SET_START_COMPAIGN_MODAL"; payload: boolean }
  | { type: "SET_SUCCESS_COMPAIGN_MODAL"; payload: boolean }
  | { type: "SET_DETAIL_COMPAIGN_SCREEN"; payload: boolean }
  | { type: "DELETE_FIELD"; payload: string }
  | { type: "SET_CAMPAIGN_TEMPLATE_TYPE"; payload: TemplateBuildType }
  | {
      type: "UPDATE_FIELD"
      payload: { oldFieldName: string; updatedField: AddFieldFormData }
    }
  | { type: "SET_FIELD_TO_EDIT"; payload: AddFieldFormData | null }
  | { type: "SET_IS_APPLY_FILTER"; payload: boolean }
  | { type: "SET_IS_ADDING_TAG_MODAL"; payload: boolean }
  | { type: "SET_IS_ADDING_CUSTOM_FIELD_MODAL"; payload: boolean }
  | {
      type: "TEMP_CRM_FILTERS"
      payload: {
        temp_column_selected: { [key: string]: KeywordFilter }
      }
    }
  | {
      type: "SET_DATE_RANGE"
      payload: {
        startDate: Date
        endDate: Date
      }
    }
  | { type: "SET_TIME_FROM"; payload: string | null }
  | { type: "SET_TIME_TO"; payload: string | null }
  | {
      type: "CONTACT_PROFILE_DETAIL_SCREEN_DATA"
      payload: {
        isContatProfileDetail?: Lead
      }
    }
  | {
      type: "SET_SELECTED_TAGS"
      payload: {
        selectedTags: Tag[]
      }
    }
  | { type: "SET_IS_SHOWING_COPILOT_SIDEBAR"; payload: boolean }
  | {
      type: "SET_EXPORT_DATA_STATUS"
      payload: boolean
    }
  | { type: "SET_IS_SHOWING_TEMPLATE_NAME_MODAL"; payload: boolean }
  | { type: "FROM_TEMPLATE_PAGE"; payload: boolean }
  | { type: "SET_IS_TEMPLATE_NAME"; payload: string }
  | {
      type: "SET_CAMPAIGN_TAG_MODAL"
      payload: {
        isShowingCampaignTagModal: boolean
        isCampaTagTypeModal: string
      }
    }
  | {
      type: "SET_CAMPAIGN_INCLUDED_TAGS"
      payload: {
        campaignIncludedTags: Tag[]
      }
    }
  | {
      type: "SET_CAMPAIGN_EXCLUDED_TAGS"
      payload: {
        campaignExcludedTags: Tag[]
      }
    }
  | {
      type: "SET_TAGS_LIST"
      payload: {
        tags_list: Tag[]
      }
    }
  | {
      type: "SET_CUSTOM_FIELDS"
      payload: {
        custom_fields: CustomField[]
      }
    }
  | { type: "SET_IS_SHOWING_CAMPAIGN_RENAME_MODAL"; payload: boolean }
  | { type: "SET_IS_SHOWING_CAMPAIGN_DELETE_MODAL"; payload: boolean }
  | { type: "SET_IS_SHOWING_TEMPLATE_RENAME_MODAL"; payload: boolean }
  | { type: "SET_IS_SHOWING_TEMPLATE_DELETE_MODAL"; payload: boolean }
  | { type: "SET_DATE_FILTER"; payload: boolean }
  | { type: "SET_TEMP_RENAME"; payload: string }
  | { type: "SET_EXPORT_IN_PROGRESS"; payload: boolean }
  | { type: "SET_EXPORT_SUCCESS"; payload: boolean }
  | { type: "SET_EXPORT_ERROR"; payload: string | null }
  | { type: "SET_BUILDER_LOADING"; payload: boolean }

  // Import related actions
  | { type: "SET_IMPORT_STEP"; payload: ImportStep }
  | { type: "SET_IMPORT_FILE"; payload: File | null }
  | { type: "SET_IMPORT_OPTION"; payload: "new" | "existing" }
  | { type: "SET_IMPORT_ERROR"; payload: string | null }
  | { type: "SET_IMPORT_COLUMN_MAPPINGS"; payload: ColumnMapping[] }
  | { type: "SET_IMPORT_LOADING"; payload: boolean }
  | { type: "RESET_IMPORT_STATE" }

export interface CRMContextProps {
  crmState: CRMState
  crmDispatch: React.Dispatch<CRMAction>
}

type Step = "upload" | "map" | "preview"

interface ImportContextType {
  // State
  currentStep: Step
  file: File | null
  importOption: "new" | "existing"
  error: string | null
  columnMappings: any[]

  // Actions
  setCurrentStep: (step: Step) => void
  setFile: (file: File | null) => void
  setImportOption: (option: "new" | "existing") => void
  setError: (error: string | null) => void
  setColumnMappings: (mappings: any[]) => void

  // Helper functions
  validateFile: (file: File) => boolean
  handleStepClick: (step: Step) => void
  handleBack: () => void
  handleNext: () => void
  handleRemoveFile: () => void
}

export type ColumnStatus = "unmapped" | "mapped" | "skipped"
// MAP Contacts Types 
export type Column = {
  columnName: string;
  sampleData: string;
  mappedTo: string | null;
  status: ColumnStatus;
}

//enum for custom fields types
export enum CustomFieldType {
  String = "String",
  Boolean = "Boolean",
  Number = "Number",
  Selector = "Selector",
  Date = "Date"
}

interface FieldTypeInfo {
  label: string;
  value: CustomFieldType;
}

// Map enum values to display information
export const FIELD_TYPE_OPTIONS: FieldTypeInfo[] = [
  {
    label: "String",
    value: CustomFieldType.String,

  },
  {
    label: "Boolean",
    value: CustomFieldType.Boolean,

  },
  {
    label: "Number",
    value: CustomFieldType.Number,

  },
  {
    label: "Dropdown",
    value: CustomFieldType.Selector,

  },
  {
    label: "Date",
    value: CustomFieldType.Date,

  }
];

export interface CustomField {
  id:string
  type: string
  name: string
  description: string
  isActive: boolean
  createdMethod: string
  validation: Record<string, unknown>
}

// Add to your existing context interface
export interface CRMContextType {
  // ... existing types
  customFields: CustomField[]
  setCustomFields: (fields: CustomField[]) => void
}