import {
  clickStreamFilter,
  dropDownAnalysisFilter,
  regionalMapFilter,
  speedPerformanceInitialState,
  userBehaviorFilterInitialState,
  type AnalyticsAction,
  type AnalyticsState,
  predictiveModelingInitialState,
  DropOffOverTimeFilter,
  DropOffByTrafficTypeFilter,
  DropOffByVisitorTypeFilter,
  dropOffOverTimeInitialState,
  dropOffByVisitorTypeInitialState,
  dropOffByTrafficTypeInitialState,
  dropOffPercentageInitialState
} from './types'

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
          isFetched: true,
          pageNumber: action.payload.pageNumber,
          totalLandings: action.payload.totalLandings
        }
      }

    case 'APPEND_LANDINGS':
      return {
        ...state,
        landingPages: {
          pages: action.payload.pages,
          isFetching: false,
          isFetched: true,
          pageNumber: action.payload.pageNumber,
          totalLandings: action.payload.totalLandings
        }
      }
    case 'SELECT_LANDING_PAGE':
      return {
        ...state,
        // selectedLandingPageId: action.payload.selectedLandingpageId,
        commonFilters: {
          ...state.commonFilters,
          ...action.payload
        },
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
          userBehaviourAnalysisHoverEngagement: {
            ...state.analytics.userBehaviourAnalysisHoverEngagement,
            isFetching: true
          },
          userBehaviourAnalysisHeatmap: {
            ...state.analytics.userBehaviourAnalysisHeatmap,
            isFetching: true
          },
          userBehaviourAnalysisTimeOnPage: {
            ...state.analytics.userBehaviourAnalysisTimeOnPage,
            isFetching: true
          },
          userBehaviourAnalysisScrollDepth: {
            ...state.analytics.userBehaviourAnalysisScrollDepth,
            isFetching: true
          },
          dropDownAnalysis: {
            ...state.analytics.dropDownAnalysis,
            isFetching: true
          },
          reginalMap: {
            ...state.analytics.reginalMap,
            isFetching: true
          },
          predictive_modeling: {
            ...state.analytics.predictive_modeling,
            isFetching: true
          },
          top5ReginalMapCountryData: {
            ...state.analytics.top5ReginalMapCountryData,
            isFetching: true
          },
          dropOffByTrafficType: {
            ...state.analytics.dropOffByTrafficType,
            isFetching: true
          },
          dropOffByVisitorType: {
            ...state.analytics.dropOffByVisitorType,
            isFetching: true
          },
          dropOffOverTime: {
            ...state.analytics.dropOffOverTime,
            isFetching: true
          },
          dropOffPercentage: {
            ...state.analytics.dropOffPercentage,
            isFetching: true
          }
        }
      }
    case 'RESET_ALL_FETCHING_STATES':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          clickStream: {
            ...state.analytics.clickStream,
            isFetching: false
          },
          speed_performance: {
            ...state.analytics.speed_performance,
            isFetching: false
          },
          userBehaviourAnalysis: {
            ...state.analytics.userBehaviourAnalysis,
            isFetching: false
          },
          userBehaviourAnalysisHoverEngagement: {
            ...state.analytics.userBehaviourAnalysisHoverEngagement,
            isFetching: false
          },
          userBehaviourAnalysisHeatmap: {
            ...state.analytics.userBehaviourAnalysisHeatmap,
            isFetching: false
          },
          userBehaviourAnalysisTimeOnPage: {
            ...state.analytics.userBehaviourAnalysisTimeOnPage,
            isFetching: false
          },
          userBehaviourAnalysisScrollDepth: {
            ...state.analytics.userBehaviourAnalysisScrollDepth,
            isFetching: false
          },
          dropDownAnalysis: {
            ...state.analytics.dropDownAnalysis,
            isFetching: false
          },
          reginalMap: {
            ...state.analytics.reginalMap,
            isFetching: false
          },
          predictive_modeling: {
            ...state.analytics.predictive_modeling,
            isFetching: false
          },
          // top5ReginalMapCountryData: {
          //   ...state.analytics.top5ReginalMapCountryData,
          //   isFetching: false
          // },
          dropOffByTrafficType: {
            ...state.analytics.dropOffByTrafficType,
            isFetching: false
          },
          dropOffByVisitorType: {
            ...state.analytics.dropOffByVisitorType,
            isFetching: false
          },
          dropOffOverTime: {
            ...state.analytics.dropOffOverTime,
            isFetching: false
          },
          dropOffPercentage: {
            ...state.analytics.dropOffPercentage,
            isFetching: false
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
    case 'RESET_IFRAMES_HEATMAP':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          iframe_urls: {
            ...state.analytics.iframe_urls,
            heat_map: '',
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
    case 'UPDATE_FUNNEL_ID_FILTER':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          speed_performance: {
            ...state.analytics.speed_performance,
            isFetching: true,
            filters: {
              ...state.analytics.speed_performance.filters
            }
          },
          dropOffPercentage: {
            ...state.analytics.dropOffPercentage,
            isFetching: true,
            filters: {
              ...state.analytics.dropOffPercentage.filters,
              funnel_id: action.payload.funnel_id
            }
          },
          dropOffOverTime: {
            ...state.analytics.dropOffOverTime,
            isFetching: true,
            filters: {
              ...state.analytics.dropOffOverTime.filters
            }
          },
          clickStream: {
            ...state.analytics.clickStream,
            isFetching: true,
            filters: {
              ...state.analytics.clickStream.filters
            }
          },
          dropOffByVisitorType: {
            ...state.analytics.dropOffByVisitorType,
            isFetching: true,
            filters: {
              ...state.analytics.dropOffByVisitorType.filters
            }
          },
          dropOffByTrafficType: {
            ...state.analytics.dropOffByTrafficType,
            isFetching: true,
            filters: {
              ...state.analytics.dropOffByTrafficType.filters
            }
          },
          userBehaviourAnalysisHoverEngagement: {
            ...state.analytics.userBehaviourAnalysisHoverEngagement,
            isFetching: true,
            filters: {
              ...state.analytics.userBehaviourAnalysisHoverEngagement.filters,
              funnel_id: action.payload.funnel_id
            }
          },
          userBehaviourAnalysisHeatmap: {
            ...state.analytics.userBehaviourAnalysisHeatmap,
            isFetching: true,
            filters: {
              ...state.analytics.userBehaviourAnalysisHeatmap.filters,
              funnel_id: action.payload.funnel_id
            }
          },
          userBehaviourAnalysisScrollDepth: {
            ...state.analytics.userBehaviourAnalysisScrollDepth,
            isFetching: true,
            filters: {
              ...state.analytics.userBehaviourAnalysisScrollDepth.filters,
              funnel_id: action.payload.funnel_id
            }
          },
          userBehaviourAnalysis: {
            ...state.analytics.userBehaviourAnalysis,
            isFetching: true,
            filters: {
              ...state.analytics.userBehaviourAnalysis.filters
            }
          },
          userBehaviourAnalysisTimeOnPage: {
            ...state.analytics.userBehaviourAnalysisTimeOnPage,
            isFetching: true,
            filters: {
              ...state.analytics.userBehaviourAnalysisTimeOnPage.filters
            }
          },
          impact_on_user_engagement: {
            ...state.analytics.impact_on_user_engagement,
            isFetching: true,
            filters: {
              ...state.analytics.impact_on_user_engagement.filters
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
            continents: action?.payload?.continents || [],
            cumulativeData: action.payload?.cumulativeData || null,
            datewiseData: action.payload?.datewiseData || [],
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
    case 'SET_CLICK_STREAM_ANALYTICS_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          clickStream: {
            ...state.analytics.clickStream,
            clickStreamAnalyticData: action.payload.clickStreamAnalyticData,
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
            userBehaviourAnalysisData: action.payload,
            isFetching: false
          }
        }
      }

    case 'SET_USER_BEHAVIOUR_HOVER_ENGAGEMENT_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          userBehaviourAnalysisHoverEngagement: {
            ...state.analytics.userBehaviourAnalysisHoverEngagement,
            userBehaviourHoverEngagementData: action.payload,
            isFetching: false
          }
        }
      }

    case 'SET_USER_BEHAVIOUR_HEATMAP_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          userBehaviourAnalysisHeatmap: {
            ...state.analytics.userBehaviourAnalysisHeatmap,
            userBehaviourHeatmapData: action.payload,
            isFetching: false
          }
        }
      }
    case 'SET_USER_BEHAVIOUR_TIME_ON_PAGE_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          userBehaviourAnalysisTimeOnPage: {
            ...state.analytics.userBehaviourAnalysisTimeOnPage,
            userBehaviourTimeOnPageData: action.payload,
            isFetching: false
          }
        }
      }
    case 'SET_USER_BEHAVIOUR_SCROLL_DEPTH_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          userBehaviourAnalysisScrollDepth: {
            ...state.analytics.userBehaviourAnalysisScrollDepth,
            userBehaviourScrollDepthData: action.payload,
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
        analytics: {
          ...state.analytics,
          top5ReginalMapCountryData: {
            data: action.payload,
            isFetching: false
          }
        }
      }

    case 'SET_REGIONAL_MAP_IFRAMES':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          iframe_urls: {
            ...state.analytics.iframe_urls,
            countries_regional_map: action.payload.iframe_url
          },
          reginalMap: {
            ...state.analytics.reginalMap
          }
        }
      }

    case 'SET_REGIONAL_MAP_LOADING':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          reginalMap: {
            ...state.analytics.reginalMap,
            isFetching: true
          }
        }
      }

    case 'SET_USER_ENGAGEMENT_IMPACT':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          userEngagementImpact: {
            data: action.payload,
            isFetching: false
          }
        }
      }
    case 'SET_PREDICTIVE_MODELING_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          predictive_modeling: {
            ...state.analytics.predictive_modeling,
            data: action.payload,
            isFetching: false
          }
        }
      }
    case 'SET_REGIONAL_MAP_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          reginalMap: {
            ...state.analytics.reginalMap,
            isFetching: false,
            RegionalMapData: action.payload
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
            cumulativeData: action.payload.cumulativeData,
            data: action.payload.graph,
            continents: action.payload.continents || [],
            isFetching: false
          }
        }
      }
    case 'UPDATE_FILTERS_FOR_ALL':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          speed_performance: {
            ...state.analytics.speed_performance,
            isFetching: true,
            filters: {
              ...state.analytics.speed_performance.filters,
              ...action.payload
            }
          },
          impact_on_user_engagement: {
            ...state.analytics.impact_on_user_engagement,
            isFetching: true,
            filters: {
              ...state.analytics.impact_on_user_engagement.filters,
              ...action.payload
            }
          },
          userBehaviourAnalysis: {
            ...state.analytics.userBehaviourAnalysis,
            isFetching: true,
            filters: {
              ...state.analytics.userBehaviourAnalysis.filters,
              ...action.payload
            }
          },
          userBehaviourAnalysisHoverEngagement: {
            ...state.analytics.userBehaviourAnalysisHoverEngagement,
            isFetching: true,
            filters: {
              ...state.analytics.userBehaviourAnalysisHoverEngagement.filters,
              ...action.payload
            }
          },
          userBehaviourAnalysisHeatmap: {
            ...state.analytics.userBehaviourAnalysisHeatmap,
            isFetching: true,
            filters: {
              ...state.analytics.userBehaviourAnalysisHeatmap.filters,
              ...action.payload
            }
          },
          userBehaviourAnalysisTimeOnPage: {
            ...state.analytics.userBehaviourAnalysisTimeOnPage,
            isFetching: true,
            filters: {
              ...state.analytics.userBehaviourAnalysisTimeOnPage.filters,
              ...action.payload
            }
          },
          userBehaviourAnalysisScrollDepth: {
            ...state.analytics.userBehaviourAnalysisScrollDepth,
            isFetching: true,
            filters: {
              ...state.analytics.userBehaviourAnalysisScrollDepth.filters,
              ...action.payload
            }
          },
          clickStream: {
            ...state.analytics.clickStream,
            isFetching: true,
            filters: {
              ...state.analytics.clickStream.filters,
              ...action.payload
            }
          },
          dropDownAnalysis: {
            ...state.analytics.dropDownAnalysis,
            isFetching: true,
            filters: {
              ...state.analytics.dropDownAnalysis.filters,
              ...action.payload
            }
          },
          predictive_modeling: {
            ...state.analytics.predictive_modeling,
            isFetching: true,
            filters: {
              ...state.analytics.predictive_modeling.filters,
              ...action.payload
            }
          },
          dropOffOverTime: {
            ...state.analytics.dropOffOverTime,
            isFetching: true,
            filters: {
              ...state.analytics.dropOffOverTime.filters,
              ...(action.payload as DropOffOverTimeFilter)
            }
          },
          dropOffByTrafficType: {
            ...state.analytics.dropOffByTrafficType,
            isFetching: true,
            filters: {
              ...state.analytics.dropOffByTrafficType.filters,
              ...(action.payload as DropOffByTrafficTypeFilter)
            }
          },
          dropOffByVisitorType: {
            ...state.analytics.dropOffByVisitorType,
            isFetching: true,
            filters: {
              ...state.analytics.dropOffByVisitorType.filters,
              ...(action.payload as DropOffByVisitorTypeFilter)
            }
          },
          dropOffPercentage: {
            ...state.analytics.dropOffPercentage,
            isFetching: true,
            filters: {
              ...state.analytics.dropOffPercentage.filters,
              ...action.payload
            }
          },
          reginalMap: {
            ...state.analytics.reginalMap,
            isFetching: true,
            filters: {
              ...state.analytics.reginalMap.filters,
              ...action.payload
            }
          }
        }
      }

    case 'CLEAR_FILTERS_FOR_ALL':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          speed_performance: {
            ...state.analytics.speed_performance,
            isFetching: true,
            filters: speedPerformanceInitialState
          },
          userBehaviourAnalysis: {
            ...state.analytics.userBehaviourAnalysis,
            isFetching: true,
            filters: userBehaviorFilterInitialState
          },
          userBehaviourAnalysisHoverEngagement: {
            ...state.analytics.userBehaviourAnalysisHoverEngagement,
            isFetching: true,
            filters: userBehaviorFilterInitialState
          },
          userBehaviourAnalysisHeatmap: {
            ...state.analytics.userBehaviourAnalysisHeatmap,
            isFetching: true,
            filters: userBehaviorFilterInitialState
          },
          userBehaviourAnalysisTimeOnPage: {
            ...state.analytics.userBehaviourAnalysisTimeOnPage,
            isFetching: true,
            filters: userBehaviorFilterInitialState
          },
          userBehaviourAnalysisScrollDepth: {
            ...state.analytics.userBehaviourAnalysisScrollDepth,
            isFetching: true,
            filters: {
              ...userBehaviorFilterInitialState,
              funnel_id:
                state.analytics.userBehaviourAnalysisScrollDepth.filters
                  .funnel_id
            }
          },

          clickStream: {
            ...state.analytics.clickStream,
            isFetching: true,
            filters: clickStreamFilter
          },
          dropDownAnalysis: {
            ...state.analytics.dropDownAnalysis,
            isFetching: true,
            filters: dropDownAnalysisFilter
          },
          reginalMap: {
            ...state.analytics.reginalMap,
            isFetching: true,
            filters: regionalMapFilter
          },
          predictive_modeling: {
            ...state.analytics.predictive_modeling,
            isFetching: true,
            filters: predictiveModelingInitialState.filters
          },
          dropOffOverTime: {
            ...state.analytics.dropOffOverTime,
            isFetching: true,
            filters: dropOffOverTimeInitialState
          },
          dropOffByTrafficType: {
            ...state.analytics.dropOffByTrafficType,
            isFetching: true,
            filters: dropOffByTrafficTypeInitialState
          },
          dropOffByVisitorType: {
            ...state.analytics.dropOffByVisitorType,
            isFetching: true,
            filters: dropOffByVisitorTypeInitialState
          },
          dropOffPercentage: {
            ...state.analytics.dropOffPercentage,
            isFetching: true,
            filters: {
              ...dropOffPercentageInitialState,
              funnel_id: state.analytics.dropOffPercentage.filters.funnel_id
            }
          }
        }
      }
    case 'SET_DROP_OFF_ANALYSIS_BY_TRAFFIC_TYPE_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          dropOffByTrafficType: {
            ...state.analytics.dropOffByTrafficType,
            data: action.payload,
            isFetching: false
          }
        }
      }
    case 'SET_DROP_OFF_ANALYSIS_BY_VISITOR_TYPE_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          dropOffByVisitorType: {
            ...state.analytics.dropOffByVisitorType,
            data: action.payload,
            isFetching: false
          }
        }
      }
    case 'SET_DROP_OFF_OVER_TIME_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          dropOffOverTime: {
            ...state.analytics.dropOffOverTime,
            data: action.payload,
            isFetching: false
          }
        }
      }
    case 'SET_DROP_OFF_PERCENTAGE_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          dropOffPercentage: {
            ...state.analytics.dropOffPercentage,
            data: action.payload,
            isFetching: false
          }
        }
      }
    case 'SET_EXPORTABLE_CHARTS_DATA':
      return {
        ...state,
        analytics: {
          ...state.analytics,
          charts: {
            ...state.analytics.charts,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            data: state.analytics.charts.data.some(
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (chart: any) => chart.title === action.payload.title
            )
              ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
                state.analytics.charts.data.map((chart: any) =>
                  chart.title === action.payload.title ? action.payload : chart
                )
              : [...state.analytics.charts.data, action.payload], // Append if not found
            isFetching: false
          }
        }
      }
    // case 'UPDATE_COMMON_FILTERS':
    //   return {
    //     ...state,
    //     commonFilters: {
    //       ...state.commonFilters,
    //       ...action.payload
    //     }
    //   }  

    default:
      return state
  }
}
