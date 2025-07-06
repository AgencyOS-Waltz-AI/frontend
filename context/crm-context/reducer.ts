import { type CRMState, type CRMAction, type KeywordFilter, type Tag, TemplateBuildType, FilterItem, type PaginationMeta, CustomField } from "./types"
import type { Lead } from "@/hooks/business-logic-hooks/useLeads"

// Helper function to format time for date picker
const formatTimeForDatePicker = (date: Date): string => {
  const hours = date.getHours()
  const minutes = date.getMinutes()
  const ampm = hours >= 12 ? "PM" : "AM"
  const displayHours = hours % 12 || 12
  const displayMinutes = minutes.toString().padStart(2, "0")
  return `${displayHours}:${displayMinutes} ${ampm}`
}

export const initialCRMState: CRMState = {
  pageType: '',
  columnVisibility: {},
  isTableLoading: false, 
  isFilterLoading:false,
  leadsFilters: [] as FilterItem[],
  isLoadingLeadsTable: false,
  leadsPaginationMeta: {} as PaginationMeta,
  leads: [],
  isAddingContact: false,
  isAddingField: false,
  customFields: [],
  crm_columns_selected: [] as KeywordFilter[],
  selected_columns: [],
  temp_column_selected: {},
  isCompaignTypeModal: false,
  isSelectCompaignTemplateModal: false,
  isCompaignCreateModal: false,
  isStartCompaignModal: false,
  isSuccessCompaignModal: false,
  isDetailCompaignScreen: false,
  isImportDataModal: false,
  fieldToEdit: null,
  isAddingTagModal: false,
  isAddingCustomFieldModal: false,
  datePicker: {
    dateRange: [
      {
        startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
        endDate: new Date(),
        key: "selection",
      },
    ],
    timeFrom: "12:00 AM",
    timeTo: formatTimeForDatePicker(new Date()),
    isApplyFilter: false,
  },
  isIntitalDateFilter: false,
  isContatProfileDetail: {} as Lead,
  selectedTags: [] as Tag[],
  isShowingCopilotSidebar: false,
  exportData: false,
  templateName: "",
  isShowingTemplateNameModal: false,
  fromTempalatePage: false,
  isShowingCampaignTagModal: false,
  isCampaTagTypeModal: "SET_INCLUDED_CAMPAIGN_TAGS",
  campaignIncludedTags: [] as Tag[],
  campaignExcludedTags: [] as Tag[],
  createCampaignTemplateType: TemplateBuildType.SCRATCH,
  tags_list: [] as Tag[],
  custom_fields: [] as CustomField[],
  isShowingCampaignDeleteModal: false,
  isShowingCampaignRenameModal: false,
  isShowingTemplateDeleteModal: false,
  isShowingTemplateRenameModal: false,
  tempStoreRename: "",
  exportInProgress: false,
  exportSuccess: false,
  exportError: null,
  isLoadingBuilder: false,
  
}

export function crmReducer(state: CRMState, action: CRMAction): CRMState {
  switch (action.type) {

    case 'SET_LEADS_FILTERS':
      return {
        ...state,
        leadsFilters: action.payload as FilterItem[] || []
      }

    case 'SET_PAGE_TYPE':
      return {
        ...state,
        pageType: action.payload
      }

    case 'SET_COLUMN_VISIBILITY':
      return {
        ...state,
        columnVisibility: action.payload
      }
      
    case 'SET_IS_LOADING_LEADS_TABLE':
      return {
        ...state,
        isLoadingLeadsTable: action.payload
      }
    case 'SET_LEADS_PAGINATION_META':
      return {
        ...state,
        leadsPaginationMeta: action.payload
      }
    case 'SET_LEADS':
      return {
        ...state,
        leads: action.payload
      }
      
      case 'SET_TABLE_LOADING':
        return {
          ...state,
          isTableLoading: action.payload
        }
        case 'SET_FILTER_LOADING':
          return {
            ...state,
            isFilterLoading: action.payload
          }

          case 'SET_COLUMN_VISIBILITY':
      return {
        ...state,
        columnVisibility: action.payload
      }
          
    case "SET_IS_ADDING_CONTACT":
      return {
        ...state,
        isAddingContact: action.payload,
      }
    case "SET_IS_ADDING_FIELD":
      return {
        ...state,
        isAddingField: action.payload,
      }
    case "ADD_CONTACT":
      return {
        ...state,
        isAddingContact: false,
      }
    case "ADD_FIELD":
      return {
        ...state,
        isAddingField: false,
        customFields: [...state.customFields, action.payload],
      }
    case "CRM_FILTERS":
      return {
        ...state,
        crm_columns_selected: action?.payload.crm_columns_selected || [],
        selected_columns: action?.payload?.selected_columns || [],
      }
    case "SET_COMPAIGN_TYPE_MODAL":
      return {
        ...state,
        isCompaignTypeModal: action.payload,
      }
    case "SET_COMPAIGN_TEMPLATE_MODAL": {
      return {
        ...state,
        isSelectCompaignTemplateModal: action.payload,
      }
    }
    case "SET_IS_COMPAIGN_CREATE_MODAL":
      return {
        ...state,
        isCompaignCreateModal: action.payload,
      }
    case "SET_START_COMPAIGN_MODAL": {
      return {
        ...state,
        isStartCompaignModal: action.payload,
      }
    }
    case "SET_SUCCESS_COMPAIGN_MODAL": {
      return {
        ...state,
        isSuccessCompaignModal: action.payload,
      }
    }
    case "SET_CAMPAIGN_TEMPLATE_TYPE": {
      const newState = {
        templateName: state?.templateName,
        campaignIncludedTags: state?.campaignIncludedTags,
        campaignExcludedTags: state?.campaignExcludedTags,
        isShowingCopilotSidebar: state?.isShowingCopilotSidebar,
        createCampaignTemplateType: action.payload,
      }
      const finalState = {
        ...state,
        createCampaignTemplateType: action.payload,
      }
      if (typeof window !== "undefined") {
        localStorage.setItem("crmState", JSON.stringify(newState))
      }
      return finalState
    }
    case "SET_IMPORT_DATA_MODAL": {
      return {
        ...state,
        isImportDataModal: action.payload,
      }
    }
    case "SET_DETAIL_COMPAIGN_SCREEN": {
      return {
        ...state,
        isDetailCompaignScreen: action.payload,
      }
    }

    case "DELETE_FIELD":
      return {
        ...state,
        customFields: state.customFields.filter((field) => field.fieldId !== action.payload),
      }

    case "UPDATE_FIELD":
      return {
        ...state,
        customFields: state.customFields.map((field) =>
          field.fieldName === action.payload.oldFieldName ? action.payload.updatedField : field,
        ),
        fieldToEdit: null,
        isAddingField: false,
      }

    case "SET_FIELD_TO_EDIT":
      return {
        ...state,
        fieldToEdit: action.payload,
      }

    case "SET_IS_APPLY_FILTER":
      return {
        ...state,
        datePicker: {
          ...state.datePicker,
          isApplyFilter: action.payload,
        },
      }

    case "SET_IS_ADDING_TAG_MODAL":
      return {
        ...state,
        isAddingTagModal: action.payload,
      }
    case "SET_IS_ADDING_CUSTOM_FIELD_MODAL":
      return {
        ...state,
        isAddingCustomFieldModal: action.payload,
      }
    case "TEMP_CRM_FILTERS":
      return {
        ...state,
        temp_column_selected: action.payload.temp_column_selected || {},
      }
    case "SET_DATE_RANGE":
      return {
        ...state,
        datePicker: {
          ...state.datePicker,
          dateRange: [
            {
              startDate: action.payload.startDate,
              endDate: action.payload.endDate,
              key: "selection",
            },
          ],
        },
      }

    case "SET_TIME_FROM":
      return {
        ...state,
        datePicker: {
          ...state.datePicker,
          timeFrom: action.payload,
        },
      }

    case "SET_TIME_TO":
      return {
        ...state,
        datePicker: {
          ...state.datePicker,
          timeTo: action.payload,
        },
      }
    case "CONTACT_PROFILE_DETAIL_SCREEN_DATA":
      return {
        ...state,
        isContatProfileDetail: action.payload.isContatProfileDetail || ({} as Lead),
      }
    case "SET_SELECTED_TAGS":
      return {
        ...state,
        selectedTags: action.payload.selectedTags || [],
      }
    case "SET_IS_SHOWING_COPILOT_SIDEBAR": {
      const newState = {
        templateName: state?.templateName,
        campaignIncludedTags: state?.campaignIncludedTags,
        campaignExcludedTags: state?.campaignExcludedTags,
        createCampaignTemplateType: state?.createCampaignTemplateType,
        isShowingCopilotSidebar: action.payload,
      }
      const finalState = { ...state, isShowingCopilotSidebar: action.payload }
      if (typeof window !== "undefined") {
        localStorage.setItem("crmState", JSON.stringify(newState))
      }
      return finalState
    }
    case "SET_EXPORT_DATA_STATUS":
      return {
        ...state,
        exportData: action.payload,
      }
    case "SET_IS_SHOWING_TEMPLATE_NAME_MODAL":
      return {
        ...state,
        isShowingTemplateNameModal: action.payload,
      }
    case "FROM_TEMPLATE_PAGE":
      return {
        ...state,
        fromTempalatePage: action.payload,
      }
    case "SET_IS_TEMPLATE_NAME": {
      const newState = {
        templateName: action.payload,
        campaignIncludedTags: state?.campaignIncludedTags,
        campaignExcludedTags: state?.campaignExcludedTags,
        isShowingCopilotSidebar: state?.isShowingCopilotSidebar,
        createCampaignTemplateType: state?.createCampaignTemplateType,
      }
      const finalState = { ...state, templateName: action.payload }
      if (typeof window !== "undefined") {
        localStorage.setItem("crmState", JSON.stringify(newState))
      }
      return finalState
    }
    case "SET_CAMPAIGN_TAG_MODAL": {
      return {
        ...state,
        isShowingCampaignTagModal: action.payload?.isShowingCampaignTagModal || false,
        isCampaTagTypeModal: action.payload?.isCampaTagTypeModal || "",
      }
    }
    case "SET_CAMPAIGN_INCLUDED_TAGS": {
      const newState = {
        templateName: state?.templateName,
        campaignIncludedTags: action.payload.campaignIncludedTags || [],
        campaignExcludedTags: state?.campaignExcludedTags,
        isShowingCopilotSidebar: state?.isShowingCopilotSidebar,
        createCampaignTemplateType: state?.createCampaignTemplateType,
      }
      const finalState = {
        ...state,
        campaignIncludedTags: action.payload.campaignIncludedTags || [],
      }
      if (typeof window !== "undefined") {
        localStorage.setItem("crmState", JSON.stringify(newState))
      }
      return finalState
    }

    case "SET_CAMPAIGN_EXCLUDED_TAGS": {
      const newState = {
        templateName: state?.templateName,
        campaignExcludedTags: action.payload.campaignExcludedTags || [],
        campaignIncludedTags: state?.campaignIncludedTags,
        isShowingCopilotSidebar: state?.isShowingCopilotSidebar,
        createCampaignTemplateType: state?.createCampaignTemplateType,
      }
      const finalState = {
        ...state,
        campaignExcludedTags: action.payload.campaignExcludedTags || [],
      }
      if (typeof window !== "undefined") {
        localStorage.setItem("crmState", JSON.stringify(newState))
      }
      return finalState
    }
    case "SET_TAGS_LIST": {
      return {
        ...state,
        tags_list: action.payload.tags_list || [],
      }
    }
    case "SET_CUSTOM_FIELDS": {
      return {
        ...state,
        custom_fields: action.payload.custom_fields || [],
      }
    }
    case "SET_IS_SHOWING_CAMPAIGN_RENAME_MODAL":
      return {
        ...state,
        isShowingCampaignRenameModal: action.payload,
      }
    case "SET_IS_SHOWING_CAMPAIGN_DELETE_MODAL":
      return {
        ...state,
        isShowingCampaignDeleteModal: action.payload,
      }
    case "SET_IS_SHOWING_TEMPLATE_RENAME_MODAL":
      return {
        ...state,
        isShowingTemplateRenameModal: action.payload,
      }
    case "SET_IS_SHOWING_TEMPLATE_DELETE_MODAL":
      return {
        ...state,
        isShowingTemplateDeleteModal: action.payload,
      }
    case "SET_DATE_FILTER":
      return {
        ...state,
        isIntitalDateFilter: action.payload,
      }
    case "SET_TEMP_RENAME":
      return {
        ...state,
        tempStoreRename: action.payload,
      }
    case "SET_EXPORT_IN_PROGRESS":
      return {
        ...state,
        exportInProgress: action.payload,
      }

    case "SET_EXPORT_SUCCESS":
      return {
        ...state,
        exportSuccess: action.payload,
      }

    case "SET_EXPORT_ERROR":
      return {
        ...state,
        exportError: action.payload,
      }
    case "SET_BUILDER_LOADING":
      return {
        ...state,
        isLoadingBuilder: action.payload,
      }

    default:
      return state
  }
}