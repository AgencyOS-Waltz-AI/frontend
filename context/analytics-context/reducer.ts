import { type AnalyticsAction, type AnalyticsState } from './types'

export const analyticsReducer = (
  state: AnalyticsState,
  action: AnalyticsAction
): AnalyticsState => {
  switch (action.type) {
    case 'SAVE_LANDINGS':
      return {
        ...state,
        landingPages: {
          pages: action.payload.pages,
          isFetching: false,
          isFetched: true
        }
      }
    case 'SELECT_LANDING_PAGE':
      return {
        ...state,
        selectedLandingPageId: action.payload.selectedLandingpageId,
        analytics: {
          ...state.analytics,
          clickStream: {
            ...state.analytics.clickStream,
            isFetching: true
          },
          speed_performance: {
            ...state.analytics.speed_performance,
            isFetching: true
          },
          userBehaviourAnalysis: {
            ...state.analytics.userBehaviourAnalysis,
            isFetching: true
          },
          dropDownAnalysis: {
            ...state.analytics.dropDownAnalysis,
            isFetching: true
          }
        }
      }
    case 'SET_IFRAMES':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          iframe_urls: {
            ...state.analytics.iframe_urls,
            heat_map: action.payload.heat_map,
            countries_regional_map: action.payload.countries_regional_map
          }
        }
      }
    case 'UPDATE_FILTERS':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          [action.payload.graphType]: {
            ...state.analytics[action.payload.graphType],
            isFetching: true,
            filters: {
              ...state.analytics[action.payload.graphType].filters,
              ...action.payload.filters
            }
          }
        }
      }
    case 'SET_SPEED_PERFORMACE_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          speed_performance: {
            ...state.analytics.speed_performance,
            cumulativeData: action.payload.cumulativeData,
            datewiseData: action.payload.datewiseData,
            isFetching: false
          }
        }
      }
    case 'SET_CLICK_STREAM_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          clickStream: {
            ...state.analytics.clickStream,
            clickStramData: action.payload.clickStreamData,
            isFetching: false
          }
        }
      }
    case 'SET_USER_BEHAVIOUR_ANALYSIS_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          userBehaviourAnalysis: {
            ...state.analytics.userBehaviourAnalysis,
            userBehaviourAnalysisData: action.paylaod,
            isFetching: false
          }
        }
      }
    case 'SET_DROP_OFF_ANALYSIS_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          dropDownAnalysis: {
            ...state.analytics.dropDownAnalysis,
            dropDownAnalysisData: action.payload,
            isFetching: false
          }
        }
      }
    case 'SET_TOP_5_COUNTRIES_REGIONAL_MAPS_DATA':
      return {
        ...state,
        top5ReginalMapCountryData: {
          data: action.payload,
          isFetching: false
        }
      }
    case 'SET_USER_ENGAGEMENT_IMPACT':
      return {
        ...state,
        userEngagementImpact: {
          data: action.payload,
          isFetching: false
        }
      }
    case 'SET_PREDICTIVE_MODELING_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          predictiveModeling: {
            isFetching: false,
            predictiveModelingData: action.payload
          }
        }
      }
    case 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          impact_on_user_engagement: {
            ...state.analytics.impact_on_user_engagement,
            data: action.payload,
            isFetching: false
          }
        }
      }
    default:
      return state
  }
}
