import {
  type CountryRegionalMapData,
  ResponseClickStreams,
  ResponseClickStreams,
  ResponseDropDownAnalysis,
  ResponseRegionalMapData,
  ResponseUserBehaviourAnalysis,
  ResponseUserBehaviourHeatmap,
  ResponseUserBehaviourHoverEngagement,
  ResponseUserBehaviourTimeOnPage,
  ResponseUserBehaviourScrollDepth
} from '@/lib/services'
import { LandingPage } from '@prisma/client'
import { Chart } from 'chart.js'
import { ApexOptions } from 'apexcharts'

export interface AnalyticsState {
  landingPages: {
    isFetching: boolean
    pages: (LandingPage & { subAccountId: string })[]
    isFetched: boolean
  }
  selectedLandingPageId: string
  analytics: {
    iframe_urls: {
      heat_map: string
      countries_regional_map: string
      [key: string]: string
    }
    speed_performance: {
      isFetching: boolean
      filters: SpeedPerformanceFilter
      cumulativeData: CumulativeData | null
      datewiseData: DatewiseData[]
    }
    impact_on_user_engagement: {
      isFetching: boolean
      filters: SpeedPerformanceFilter
      data: Graph[]
      cumulativeData: ImpactOnUserEngagementCumulativeData | null
      cumulativeData: ImpactOnUserEngagementCumulativeData | null
    }
    clickStream: {
      isFetching: boolean
      clickStramData: ClickStreamData[]
      clickStreamAnalyticData: ResponseClickStreams
      clickStreamAnalyticData: ResponseClickStreams
      filters: ClickStreamFilter
    }
    userBehaviourAnalysis: {
      isFetching: boolean
      userBehaviourAnalysisData: ResponseUserBehaviourAnalysis[]
      filters: UserBehaviorAnalysisFilter
    }
    userBehaviourAnalysisTimeOnPage: {
      isFetching: boolean
      filters: UserBehaviorAnalysisTimeOnPageFilter
      userBehaviourTimeOnPageData: ResponseUserBehaviourTimeOnPage
    }
    userBehaviourAnalysisHoverEngagement: {
      isFetching: boolean
      filters: UserBehaviorAnalysisHoverEngagementFilter
      userBehaviourHoverEngagementData: ResponseUserBehaviourHoverEngagement
    }
    userBehaviourAnalysisHeatmap: {
      isFetching: boolean
      filters: UserBehaviorAnalysisHeatmapFilter
      userBehaviourHeatmapData: ResponseUserBehaviourHeatmap
    }
    userBehaviourAnalysisScrollDepth: {
      isFetching: boolean
      filters: UserBehaviorAnalysisScrollDepthFilter
      userBehaviourScrollDepthData: ResponseUserBehaviourScrollDepth
    }
    userBehaviourAnalysisTimeOnPage: {
      isFetching: boolean
      filters: UserBehaviorAnalysisTimeOnPageFilter
      userBehaviourTimeOnPageData: ResponseUserBehaviourTimeOnPage
    }
    userBehaviourAnalysisHoverEngagement: {
      isFetching: boolean
      filters: UserBehaviorAnalysisHoverEngagementFilter
      userBehaviourHoverEngagementData: ResponseUserBehaviourHoverEngagement
    }
    userBehaviourAnalysisHeatmap: {
      isFetching: boolean
      filters: UserBehaviorAnalysisHeatmapFilter
      userBehaviourHeatmapData: ResponseUserBehaviourHeatmap
    }
    userBehaviourAnalysisScrollDepth: {
      isFetching: boolean
      filters: UserBehaviorAnalysisScrollDepthFilter
      userBehaviourScrollDepthData: ResponseUserBehaviourScrollDepth
    }
    dropDownAnalysis: {
      isFetching: boolean
      dropDownAnalysisData: ResponseDropDownAnalysis[]
      filters: dropDownAnalysisFilter
    }
    predictive_modeling: PredictiveModelingState
    reginalMap: {
      predictive_modeling: PredictiveModelingState
      reginalMap: {
        isFetching: boolean
        RegionalMapData: ResponseRegionalMapData[]
        filters: RegionalMapFilter
      }
    }
    top5ReginalMapCountryData: {
      data: CountryRegionalMapData[]
      isFetching: boolean
    }
    userEngagementImpact: {
      isFetching: boolean
      data: ResponseUserBehaviourAnalysis[]
    }
  }

export interface CumulativeData {
  min_server_time: number
  avg_server_time: number
  max_server_time: number
  good_server_time: string
  average_server_time: string
  bad_server_time: string
  min_page_load_time: number
  avg_page_load_time: number
  max_page_load_time: number
  good_page_load_time: string
  average_page_load_time: string
  bad_page_load_time: string
}

export interface DatewiseData {
  label: string
  min_time_network: string
  max_time_network: string
  avg_time_network: number
  min_time_server: string
  max_time_server: string
  avg_time_server: number
  min_time_transfer: string
  max_time_transfer: string
  avg_time_transfer: number
  avg_time_on_load: number
  avg_page_load_time: number
  avg_time_to_first_byte: number
  url: string
  date: string
}

// Add new interface for cumulative data for impact on user engagement
export interface ImpactOnUserEngagementCumulativeData {
  good_time_string: string
  average_time_string: string
  bad_time_string: string
  good_time: number
  bad_time: number
}

// Add new interface for cumulative data for impact on user engagement
export interface ImpactOnUserEngagementCumulativeData {
  good_time_string: string
  average_time_string: string
  bad_time_string: string
  good_time: number
  bad_time: number
}

export interface Graph {
  bounce_rate: string
  bounce_rate: string
  avg_time_on_page: number
}

export interface ClickStreamDimension {
  clickX: number
  clickY: number
}

export interface ClickStreamData {
  label: string
  dimensions: ClickStreamDimension[]
  clickCount: number
}

export interface Prediction {
  date: string
  value: number
}

export interface RegionalPrediction {
  region: string
  predictions: Prediction[]
}

export interface Prediction {
  date: string
  value: number
}

export interface RegionalPrediction {
  region: string
  predictions: Prediction[]
}

export enum device_type {
  desktop = 'desktop',
  tab = 'tablet',
  mobile = 'mobile'
}

export interface SpeedPerformanceFilter {
  device_type: device_type
  location_type: string
  locations: string[]
  period: string
  traffic_source: string
}

export interface ClickStreamFilter {
  date: string
  expanded: number
  filter_limit: number
  period: string
  type: string
  device_type?: device_type
  device_type?: device_type
}

export interface dropDownAnalysisFilter {
  funnel_id: number
  period: string
  device_type: device_type
  traffic_source: string
  user_segment: string
  kpi: string
}

export interface RegionalMapFilter {
  period: string
  device_type: device_type
  user_segment: string
  location_type: string
  location: string
}

export type UserBehaviorAnalysisFilter = SpeedPerformanceFilter
export type UserBehaviorAnalysisTimeOnPageFilter = UserBehaviorAnalysisFilter
export type UserBehaviorAnalysisHoverEngagementFilter =
  UserBehaviorAnalysisFilter
export type UserBehaviorAnalysisHeatmapFilter = UserBehaviorAnalysisFilter
export type UserBehaviorAnalysisScrollDepthFilter = UserBehaviorAnalysisFilter
export type UserBehaviorAnalysisTimeOnPageFilter = UserBehaviorAnalysisFilter
export type UserBehaviorAnalysisHoverEngagementFilter =
  UserBehaviorAnalysisFilter
export type UserBehaviorAnalysisHeatmapFilter = UserBehaviorAnalysisFilter
export type UserBehaviorAnalysisScrollDepthFilter = UserBehaviorAnalysisFilter

export const dropDownAnalysisFilter: dropDownAnalysisFilter = {
  funnel_id: -1,
  period: 'last 7 days',
  device_type: device_type.desktop,
  traffic_source: '',
  user_segment: '',
  kpi: ''
}

export interface HistoricalDataPoint {
  date: string
  value: number
}

export interface PredictedDataPoint {
  date: string
  value: number
}

export interface PredictiveModelingResponse {
  historical_data?: HistoricalDataPoint[]
  predicted_data?: PredictedDataPoint[]
}

export interface PredictiveModelingFilter {
  period: string
  kpi: string
  forecast_days: number
  date_range: string
  region: string
  device_type: device_type
  traffic_source: string
  location_type: string
  locations: string[]
  modeling_data_type: string
}

export interface PredictiveModelingState {
  data: PredictiveModelingResponse | null
  isFetching: boolean
  filters: PredictiveModelingFilter
}

// export const predictiveModelingInitialState: PredictiveModelingFilter = {
//   device_type: device_type.desktop,
//   traffic_source: '',
//   location_type: '',
//   locations: [],
//   kpi: 'nb_visits',
//   forecast_days: 30,
//   date_range: 30,
//   region: '',
//   period: 'last month'
// data: [forecast_days: number, date_range: number]
export const predictiveModelingInitialState: PredictiveModelingState = {
  data: null,
  isFetching: false,
  filters: {
    period: 'last month',
    kpi: 'nb_visits',
    forecast_days: 30,
    date_range: 'last30',
    region: '',
    device_type: device_type.desktop,
    traffic_source: 'direct',
    location_type: '',
    locations: [],
    modeling_data_type: 'predictive, historical'
  }
}

export interface HistoricalDataPoint {
  date: string
  value: number
}

export interface PredictedDataPoint {
  date: string
  value: number
}

export interface PredictiveModelingResponse {
  historical_data?: HistoricalDataPoint[]
  predicted_data?: PredictedDataPoint[]
}

export interface PredictiveModelingFilter {
  period: string
  kpi: string
  forecast_days: number
  date_range: string
  region: string
  device_type: device_type
  traffic_source: string
  location_type: string
  locations: string[]
  modeling_data_type: string
}

export interface PredictiveModelingState {
  data: PredictiveModelingResponse | null
  isFetching: boolean
  filters: PredictiveModelingFilter
}

// export const predictiveModelingInitialState: PredictiveModelingFilter = {
//   device_type: device_type.desktop,
//   traffic_source: '',
//   location_type: '',
//   locations: [],
//   kpi: 'nb_visits',
//   forecast_days: 30,
//   date_range: 30,
//   region: '',
//   period: 'last month'
// data: [forecast_days: number, date_range: number]
export const predictiveModelingInitialState: PredictiveModelingState = {
  data: null,
  isFetching: false,
  filters: {
    period: 'last month',
    kpi: 'nb_visits',
    forecast_days: 30,
    date_range: 'last30',
    region: '',
    device_type: device_type.desktop,
    traffic_source: 'direct',
    location_type: '',
    locations: [],
    modeling_data_type: 'predictive, historical'
  }
}

export const speedPerformanceInitialState: SpeedPerformanceFilter = {
  device_type: device_type.desktop,
  location_type: '',
  locations: [],
  period: 'last month',
  traffic_source: ''
}

export const clickStreamFilter: ClickStreamFilter = {
  period: 'last 7 days',
  period: 'last 7 days',
  date: 'today',
  filter_limit: -1,
  expanded: 1,
  type: 'page',
  device_type: device_type.desktop
  type: 'page',
  device_type: device_type.desktop
}

export const userBehaviorFilterInitialState = speedPerformanceInitialState

export const regionalMapFilter: RegionalMapFilter = {
  device_type: device_type.desktop,
  location: '',
  location_type: '',
  period: 'last month',
  user_segment: 'new'
}

export const initialAnalyticsState: AnalyticsState = {
  landingPages: {
    isFetching: true,
    pages: [],
    isFetched: false
  },
  selectedLandingPageId: '',
  analytics: {
    iframe_urls: {
      heat_map: '',
      countries_regional_map: ''
    },
    speed_performance: {
      isFetching: true,
      filters: speedPerformanceInitialState,
      cumulativeData: null,
      datewiseData: []
    },
    impact_on_user_engagement: {
      isFetching: false,
      filters: speedPerformanceInitialState,
      cumulativeData: null,
      cumulativeData: null,
      data: []
    },
    clickStream: {
      isFetching: true,
      clickStramData: [],
      clickStreamAnalyticData: {
        'click-stream': [
          {
            label: '',
            'click-dimension': [],
            'click-count': 0
          }
        ],
        'top-click-areas': [
          {
            label: '',
            type: '',
            total_clicks: 0
          }
        ]
      },
      clickStreamAnalyticData: {
        'click-stream': [
          {
            label: '',
            'click-dimension': [],
            'click-count': 0
          }
        ],
        'top-click-areas': [
          {
            label: '',
            type: '',
            total_clicks: 0
          }
        ]
      },
      filters: clickStreamFilter
    },
    userBehaviourAnalysis: {
      isFetching: true,
      userBehaviourAnalysisData: [],
      filters: userBehaviorFilterInitialState
    },
    userBehaviourAnalysisHeatmap: {
      isFetching: true,
      filters: userBehaviorFilterInitialState,
      userBehaviourHeatmapData: {
        elements: []
      }
    },
    userBehaviourAnalysisHoverEngagement: {
      isFetching: true,
      filters: userBehaviorFilterInitialState,
      userBehaviourHoverEngagementData: {
        nb_of_users: 0,
        avg_duration_on_page: 0,
        nb_of_actions: 0
      }
    },
    userBehaviourAnalysisTimeOnPage: {
      isFetching: true,
      filters: userBehaviorFilterInitialState,
      userBehaviourTimeOnPageData: [] as ResponseUserBehaviourTimeOnPage
    },
    userBehaviourAnalysisScrollDepth: {
      isFetching: true,
      filters: userBehaviorFilterInitialState,
      userBehaviourScrollDepthData: {
        cumulative_data: {},
        daily_data: {}
      }
    },
    userBehaviourAnalysisHeatmap: {
      isFetching: true,
      filters: userBehaviorFilterInitialState,
      userBehaviourHeatmapData: {
        elements: []
      }
    },
    userBehaviourAnalysisHoverEngagement: {
      isFetching: true,
      filters: userBehaviorFilterInitialState,
      userBehaviourHoverEngagementData: {
        nb_of_users: 0,
        avg_duration_on_page: 0,
        nb_of_actions: 0
      }
    },
    userBehaviourAnalysisTimeOnPage: {
      isFetching: true,
      filters: userBehaviorFilterInitialState,
      userBehaviourTimeOnPageData: [] as ResponseUserBehaviourTimeOnPage
    },
    userBehaviourAnalysisScrollDepth: {
      isFetching: true,
      filters: userBehaviorFilterInitialState,
      userBehaviourScrollDepthData: {
        cumulative_data: {},
        daily_data: {}
      }
    },
    dropDownAnalysis: {
      isFetching: true,
      dropDownAnalysisData: [],
      filters: dropDownAnalysisFilter
    },
    predictive_modeling: {
      ...predictiveModelingInitialState,
      isFetching: true
    },
    reginalMap: {
      predictive_modeling: {
        ...predictiveModelingInitialState,
        isFetching: true
      },
      reginalMap: {
        isFetching: true,
        RegionalMapData: [],
        filters: regionalMapFilter
      }
    },
    top5ReginalMapCountryData: {
      isFetching: true,
      data: []
    },
    userEngagementImpact: {
      isFetching: true,
      data: []
    }
  }

export type AnalyticsAction =
  | {
    type: 'SAVE_LANDINGS'
      payload: { pages: (LandingPage & { subAccountId: string })[] }
  }
  | { type: 'SELECT_LANDING_PAGE'; payload: { selectedLandingpageId: string } }
  | {
    type: 'SET_IFRAMES'
      payload: {
      heat_map: string
        countries_regional_map: string
      [key: string]: string
    }
  }
  | {
    type: 'UPDATE_FILTERS'
      payload:
        | {
        graphType: 'speed_performance'
            filters: Partial<SpeedPerformanceFilter>
      }
      | {
        graphType: 'impact_on_user_engagement'
            filters: Partial<SpeedPerformanceFilter>
      }
      | {
        graphType: 'impact_on_user_engagement'
            filters: Partial<SpeedPerformanceFilter>
      }
      | { graphType: 'clickStream'; filters: Partial<ClickStreamFilter> }
      | {
        graphType: 'userBehaviourAnalysis'
            filters: Partial<UserBehaviorAnalysisFilter>
      }
      | {
        graphType: 'dropDownAnalysis'
            filters: Partial<dropDownAnalysisFilter>
      }
      | {
        graphType: 'predictive_modeling'
            filters: Partial<PredictiveModelingFilter>
      }
      | {
        graphType: 'userBehaviourAnalysisTimeOnPage'
            filters: Partial<UserBehaviorAnalysisTimeOnPageFilter>
      }
      | {
        graphType: 'userBehaviourAnalysisHoverEngagement'
            filters: Partial<UserBehaviorAnalysisHoverEngagementFilter>
      }
      | {
        graphType: 'userBehaviourAnalysisHeatmap'
            filters: Partial<UserBehaviorAnalysisHeatmapFilter>
      }
      | {
        graphType: 'userBehaviourAnalysisScrollDepth'
            filters: Partial<UserBehaviorAnalysisScrollDepthFilter>
      }
      | {
        graphType: 'predictive_modeling'
            filters: Partial<PredictiveModelingFilter>
      }
      | {
        graphType: 'userBehaviourAnalysisTimeOnPage'
            filters: Partial<UserBehaviorAnalysisTimeOnPageFilter>
      }
      | {
        graphType: 'userBehaviourAnalysisHoverEngagement'
            filters: Partial<UserBehaviorAnalysisHoverEngagementFilter>
      }
      | {
        graphType: 'userBehaviourAnalysisHeatmap'
            filters: Partial<UserBehaviorAnalysisHeatmapFilter>
      }
      | {
        graphType: 'userBehaviourAnalysisScrollDepth'
            filters: Partial<UserBehaviorAnalysisScrollDepthFilter>
      }
  }
  | {
    type: 'SET_SPEED_PERFORMACE_DATA'
      payload: {
      cumulativeData: CumulativeData | null
        datewiseData: DatewiseData[]
    }
  }
  | {
    type: 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA'
      payload: {
      graph: Graph[]
        cumulativeData: ImpactOnUserEngagementCumulativeData | null
    }
  }
  | {
    type: 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA'
      payload: {
      graph: Graph[]
        cumulativeData: ImpactOnUserEngagementCumulativeData | null
    }
  }
  | {
    type: 'SET_CLICK_STREAM_DATA'
      payload: { clickStreamData: ClickStreamData[] }
  }
  | {
    type: 'SET_CLICK_STREAM_ANALYTICS_DATA'
      payload: {
      clickStreamAnalyticData: ResponseClickStreams
    }
  }
  | {
    type: 'SET_CLICK_STREAM_ANALYTICS_DATA'
      payload: {
      clickStreamAnalyticData: ResponseClickStreams
    }
  }
  | {
    type: 'SET_USER_BEHAVIOUR_ANALYSIS_DATA'
      paylaod: ResponseUserBehaviourAnalysis[]
  }
  | {
    type: 'SET_USER_BEHAVIOUR_HOVER_ENGAGEMENT_DATA'
      paylaod: ResponseUserBehaviourHoverEngagement
  }
  | {
    type: 'SET_USER_BEHAVIOUR_HEATMAP_DATA'
      payload: ResponseUserBehaviourHeatmap
  }
  | {
    type: 'SET_USER_BEHAVIOUR_TIME_ON_PAGE_DATA'
      payload: ResponseUserBehaviourTimeOnPage
  }
  | {
    type: 'SET_USER_BEHAVIOUR_SCROLL_DEPTH_DATA'
      payload: ResponseUserBehaviourScrollDepth
  }
  | {
    type: 'SET_USER_BEHAVIOUR_HOVER_ENGAGEMENT_DATA'
      paylaod: ResponseUserBehaviourHoverEngagement
  }
  | {
    type: 'SET_USER_BEHAVIOUR_HEATMAP_DATA'
      payload: ResponseUserBehaviourHeatmap
  }
  | {
    type: 'SET_USER_BEHAVIOUR_TIME_ON_PAGE_DATA'
      payload: ResponseUserBehaviourTimeOnPage
  }
  | {
    type: 'SET_USER_BEHAVIOUR_SCROLL_DEPTH_DATA'
      payload: ResponseUserBehaviourScrollDepth
  }
  | {
    type: 'SET_TOP_5_COUNTRIES_REGIONAL_MAPS_DATA'
      payload: CountryRegionalMapData[]
  }
  | {
    type: 'SET_USER_ENGAGEMENT_IMPACT'
      payload: ResponseUserBehaviourAnalysis[]
  }
  | {
    type: 'SET_DROP_OFF_ANALYSIS_DATA'
      payload: ResponseDropDownAnalysis[]
  }
  | {
    type: 'SET_PREDICTIVE_MODELING_DATA'
      payload: PredictiveModelingResponse | null
  }
  | {
    type: 'UPDATE_FILTERS_FOR_ALL'
      payload:
        | Partial<SpeedPerformanceFilter>
      | Partial<UserBehaviorAnalysisFilter>
      | Partial<ClickStreamFilter>
      | Partial<dropDownAnalysisFilter>
      | Partial<PredictiveModelingFilter>
      | Partial<UserBehaviorAnalysisTimeOnPageFilter>
      | Partial<UserBehaviorAnalysisHoverEngagementFilter>
      | Partial<UserBehaviorAnalysisHeatmapFilter>
      | Partial<UserBehaviorAnalysisScrollDepthFilter>
  }
  | {
    type: 'CLEAR_FILTERS_FOR_ALL'
  }
  | {
    type: 'SET_REGIONAL_MAP_DATA'
      payload: ResponseRegionalMapData[]
  }

export type analyticsType =
  | 'speed_performance'
  | 'clickStream'
  | 'userBehaviourAnalysis'
  | 'dropDownAnalysis'
  | 'predictive_modeling'
  | 'userBehaviourAnalysisTimeOnPage'
  | 'userBehaviourAnalysisHoverEngagement'
  | 'userBehaviourAnalysisHeatmap'
  | 'userBehaviourAnalysisScrollDepth'
  | 'predictive_modeling'
  | 'userBehaviourAnalysisTimeOnPage'
  | 'userBehaviourAnalysisHoverEngagement'
  | 'userBehaviourAnalysisHeatmap'
  | 'userBehaviourAnalysisScrollDepth'

export const formatSpeedperformanceData = (
    speed_performance: {
      filters: SpeedPerformanceFilter
      cumulativeData: CumulativeData | null
      datewiseData: DatewiseData[]
    },
    avg_page_load: boolean = true,
    avg_server_respnse: boolean = true
  ) => {
    const { datewiseData, cumulativeData, filters } = speed_performance

    // Format categories based on period
    const categories = datewiseData.map(data => {
      if (filters.period === 'last 7 days') {
        // Convert date string to day name
        const date = new Date(data.date)
        return date.toLocaleDateString('en-US', { weekday: 'short' }) // Returns: Mon, Tue, etc.
      }
      return data.date // Keep original date format for other periods
    })

    const series = []

    if (avg_page_load) {
      series.push({
        name: 'Avg Page Load Time',
        data: datewiseData.map(data => data.avg_page_load_time),
        color: '#2E6CFF' // Blue color for page load time
      })
    }

    if (avg_server_respnse) {
      series.push({
        name: 'Avg Server Response Time',
        data: datewiseData.map(data => data.avg_time_server),
        color: '#A4DE1B' // Green color for server response time
      })
    }

    const maxValue = Math.max(
      ...(avg_page_load ? [cumulativeData?.max_page_load_time || 0] : []),
      ...(avg_server_respnse ? [cumulativeData?.max_server_time || 0] : [])
    )

    const options: ApexOptions = {
      chart: {
        type: 'bar',
        height: 350,
        toolbar: {
          show: false
        },
        background: '#FFFFFF',
        fontFamily: 'Inter, sans-serif'
      },
      plotOptions: {
        bar: {
          // borderRadius: 4,
          columnWidth: '40%',
          dataLabels: {
            position: 'top'
          }
        }
      },
      dataLabels: {
        enabled: false
      },
      grid: {
        borderColor: '#F1F4F9', // Main grid color
        strokeDashArray: 0,
        position: 'back',
        xaxis: {
          lines: {
            show: false
          }
        },
        yaxis: {
          lines: {
            show: true
          }
        },
        padding: {
          top: 0,
          right: 0,
          bottom: 0,
          left: 0
        }
      },
      annotations: {
        yaxis: [
          {
            y: 1.5,
            borderColor: '#54AA19',
            label: {
              text: 'Good',
              borderColor: 'none',
              style: {
                // color: '#54AA19',
                background: 'transparent'
              }
            },
            strokeDashArray: 5
          },
          {
            y: 3.5,
            borderColor: '#FAD801',
            label: {
              text: 'Average',
              borderColor: 'none',
              style: {
                // color: '#FAD801',
                background: 'transparent'
              }
            },
            strokeDashArray: 5
          },
          {
            y: 4.0,
            borderColor: '#FF5C39',
            label: {
              text: 'Bad',
              borderColor: 'none',
              style: {
                // color: '#FF5C39',
                background: 'transparent'
              }
            },
            strokeDashArray: 5
          }
        ]
      },
      xaxis: {
        categories,
        axisBorder: {
          show: false
        },
        axisTicks: {
          show: false
        }
      },
      yaxis: {
        min: 0,
        max: maxValue + 1,
        tickAmount: 4,
        title: {
          text: 'Average Load Time',
          style: {
            fontSize: '14px',
            fontWeight: 400
          }
        },
        labels: {
          formatter: (value: number) => `${value.toFixed(1)}s`
        }
      },
      tooltip: {
        shared: true,
        intersect: false,
        y: {
          formatter: (value: number) => `${value.toFixed(2)}s`
        }
      },
      legend: {
        show: false
      },
      theme: {
        mode: 'light' as const
      }
    }

    return { series, options }
  }

export function getRandomLightColorWithOpacity(): string {
    // Generate random values for red, green, and blue, ensuring they are in the lighter range (128–255)
    const r = Math.floor(178 + Math.random() * 78) // 128–255
  const g = Math.floor(178 + Math.random() * 78) // 128–255
  const b = Math.floor(178 + Math.random() * 78) // 128–255

  // Convert to rgba format with opacity 0.3
  return `rgba(${r}, ${g}, ${b}, 1)`
}

export const formatClickStreamData = (clickStream: ClickStreamData[]) => {
  const labels = clickStream.map(item => item.label)

  const chartData = {
    datasets: clickStream.map((clickStreamData, index) => ({
      label: clickStreamData.label,
      data: clickStreamData.dimensions.map(dimension => ({
        x: dimension.clickX + index * 100,
        y: dimension.clickY
      })),
      backgroundColor: getRandomLightColorWithOpacity()
    }))
    // datasets: [
    //   {
    //     label: 'Click Stream Data',
    //     data: scatterData,
    //     backgroundColor: 'rgba(138, 43, 226, 0.6)' // Purple color for dots
    //   }
    // ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          label: (context: any) =>
            `ClicksX: ${context.raw.x} \n  ClicksY: ${context.raw.y}`
        }
      }
    },
    scales: {
      x: {
        beginAtZero: true,
        grid: {
          drawTicks: false,
          drawOnChartArea: false
        },
        title: {
          display: false
        },
        ticks: {
          stepSize: 100,
          align: 'center',
          callback: (value: number) => {
            return labels[Math.floor(value / 100)]
          },
          padding: 10
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          drawOnChartArea: false
        },
        title: {
          display: true,
          text: 'Click Intensity'
        }
      }
    },
    background: {
      drawCallback: (chart: Chart) => {
        // Background color management
        const { ctx, chartArea } = chart
        const width = chartArea.right - chartArea.left
        const sectionWidth = width / labels.length
        labels.forEach((label, index) => {
          ctx.save()
          ctx.fillStyle = getRandomLightColorWithOpacity()
          ctx.fillRect(
            chartArea.left + index * sectionWidth,
            chartArea.top,
            sectionWidth,
            chartArea.bottom - chartArea.top
          )
          ctx.restore()
        })
      }
    }
  }
  return { chartData, options }
}

export const formatUserBehaviorAnalysis = (
  data: ResponseUserBehaviourAnalysis[]
) => {
  const labels = data.map(
    (item, index) =>
      `${Object.keys(item)[0]} : ${Object.values(data[index])[0]}`
  )
  const percentages = data.map(item =>
    parseFloat(Object.values(item)[0].replace('%', ''))
  )

  const isEmptyData = percentages.every(item => item === 0)

  const backgroundColors = [
    '#4285F4', // Blue
    '#34A853', // Green
    '#FBBC04', // Yellow
    '#EA4335', // Red
    '#AB47BC' // Purple
  ]

  const backgroundHoverColors = [
    '#357AE8', // Darker Blue
    '#2C9E49', // Darker Green
    '#F9A825', // Darker Yellow
    '#D93025', // Darker Red
    '#9C27B0' // Darker Purple
  ]

  // Chart data configuration
  const chartData = {
    labels: isEmptyData ? ['', ...labels] : labels, // Only show meaningful labels
    datasets: [
      {
        data: isEmptyData ? [1, ...percentages] : percentages, // Filter out 0% values
        backgroundColor: isEmptyData
          ? ['#E0E0E0', ...backgroundColors]
          : backgroundColors,
        hoverBackgroundColor: isEmptyData
          ? ['#E0E0E0', ...backgroundHoverColors]
          : backgroundHoverColors,
        borderWidth: 2
      }
    ]
  }

  // Chart options
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const
      },
      tooltip: {
        callbacks: {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          label: (tooltipItem: any) => {
            const label = chartData.labels[tooltipItem.dataIndex]
            return `${label}`
          }
        }
      }
    }
  }
  return { chartData, options }
}

export const formatImpactOnEngagementData = (impact_on_user_engagement: {
  data: Graph[]
  filters: SpeedPerformanceFilter
  cumulativeData: ImpactOnUserEngagementCumulativeData | null
  cumulativeData: ImpactOnUserEngagementCumulativeData | null
}) => {
  const { data = [], filters, cumulativeData } = impact_on_user_engagement
  const { data = [], filters, cumulativeData } = impact_on_user_engagement
  const safeData = Array.isArray(data) ? data : []

  // Calculate max time from data for x-axis (convert to minutes)
  // const maxTimeInSeconds = Math.max(
  //   ...safeData.map(item => item.avg_time_on_page)
  // )
  // const maxTimeInMinutes = maxTimeInSeconds / 60
  // // Round up to nearest multiple of 0.5 minutes
  // const roundedMaxMinutes = Math.ceil(maxTimeInMinutes / 0.5) * 0.5
  // Get time values from cumulative data or use defaults
  const goodTime = cumulativeData?.good_time || 2
  const badTime = cumulativeData?.bad_time || 4
  // const maxTimeInSeconds = Math.max(
  //   ...safeData.map(item => item.avg_time_on_page)
  // )
  // const maxTimeInMinutes = maxTimeInSeconds / 60
  // // Round up to nearest multiple of 0.5 minutes
  // const roundedMaxMinutes = Math.ceil(maxTimeInMinutes / 0.5) * 0.5
  // Get time values from cumulative data or use defaults
  const goodTime = cumulativeData?.good_time || 2
  const badTime = cumulativeData?.bad_time || 4

  const series = [
    {
      name: 'Drop off rate',
      data: safeData.map(item => ({
        x: item.avg_time_on_page / 60, // Convert to minutes for display
        originalSeconds: item.avg_time_on_page, // Keep original seconds for tooltip
        y: item.bounce_rate ? parseFloat(item.bounce_rate.replace('%', '')) : 0
        y: item.bounce_rate ? parseFloat(item.bounce_rate.replace('%', '')) : 0
      }))
    }
  ]

  const options: ApexOptions = {
    chart: {
      type: 'scatter',
      // height: 350,
      // height: 350,
      zoom: {
        // enabled: true,
        // type: 'xy'
        enabled: false
      },
      toolbar: {
        show: false
      },
      background: '#FFFFFF',
      fontFamily: 'Inter, sans-serif'
    },
    markers: {
      size: 6,
      colors: ['#9B56FE'],
      strokeWidth: 0
    },
    grid: {
      padding: {
        top: 0,
        right: 20,
        bottom: 0,
        left: 20
      },
      padding: {
        top: 0,
        right: 20,
        bottom: 0,
        left: 20
      },
      xaxis: {
        lines: {
          show: false
          show: false
        }
      },
      yaxis: {
        lines: {
          show: true
        }
      }
    },
    xaxis: {
      min: 0,
      // max: roundedMaxMinutes,
      // tickAmount: roundedMaxMinutes * 2 + 1, // To get intervals of 0.5
      max: badTime / 60,
      tickAmount: (badTime / 60) * 2 + 1, // To get intervals of 0.5
      // max: roundedMaxMinutes,
      // tickAmount: roundedMaxMinutes * 2 + 1, // To get intervals of 0.5
      max: badTime / 60,
      tickAmount: (badTime / 60) * 2 + 1, // To get intervals of 0.5
      title: {
        text: 'Average Load Time',
        style: {
          fontSize: '14px',
          fontWeight: 400
        }
      },
      labels: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        formatter: (val: any): string => {
          return `${Number(val).toFixed(1)}m`
        }
      }
    },
    yaxis: {
      min: 0,
      max: 100,
      title: {
        text: 'Drop off rate',
        style: {
          fontSize: '14px',
          fontWeight: 400
        }
      },
      labels: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        formatter: (val: any): string => {
          return `${Number(val).toFixed(0)}%`
        }
      }
    },
    tooltip: {
      shared: false,
      intersect: true,
      x: {
        show: true,
        formatter: () =>
          filters.locations?.length
            ? filters.locations.join(', ')
            : 'World Wide'
      },
      y: {
        title: {
          formatter: () => 'Drop off rate:'
        },
        formatter: (value, { seriesIndex, dataPointIndex, w }) => {
          const data = w.globals.initialSeries[seriesIndex].data[dataPointIndex]
          return `${value}% at ${data.originalSeconds}s`
        }
      }
    },
    annotations: {
      xaxis: [
        {
          x: 0,
          x2: goodTime / 60, // Convert to minutes
          fillColor: 'rgba(29, 177, 24, 0.06)', // Green for good
          opacity: 1,
          borderColor: '#1DB118',
          label: {
            text: 'Good',
            borderColor: 'none',
            style: {
              background: 'transparent'
            }
          }
        },
        {
          x: goodTime / 60,
          x2: badTime / 60,
          fillColor: 'rgba(174, 177, 24, 0.06)', // Yellow for average
          opacity: 1,
          borderColor: '#1DB118',
          label: {
            text: 'Average',
            borderColor: 'none',
            style: {
              background: 'transparent'
            }
          }
        },
        {
          x: badTime / 60,
          x2: Math.max(...safeData.map(item => item.avg_time_on_page)) / 60,
          fillColor: 'rgba(255, 222, 215, 0.35)', // Red for bad
          opacity: 1,
          borderColor: '#1DB118',
          label: {
            text: 'Bad',
            borderColor: 'none',
            style: {
              background: 'transparent'
            }
          }
        }
      ]
      shared: false,
      intersect: true,
      x: {
        show: true,
        formatter: () =>
          filters.locations?.length
            ? filters.locations.join(', ')
            : 'World Wide'
      },
      y: {
        title: {
          formatter: () => 'Drop off rate:'
        },
        formatter: (value, { seriesIndex, dataPointIndex, w }) => {
          const data = w.globals.initialSeries[seriesIndex].data[dataPointIndex]
          return `${value}% at ${data.originalSeconds}s`
        }
      }
    },
    annotations: {
      xaxis: [
        {
          x: 0,
          x2: goodTime / 60, // Convert to minutes
          fillColor: 'rgba(29, 177, 24, 0.06)', // Green for good
          opacity: 1,
          borderColor: '#1DB118',
          label: {
            text: 'Good',
            borderColor: 'none',
            style: {
              background: 'transparent'
            }
          }
        },
        {
          x: goodTime / 60,
          x2: badTime / 60,
          fillColor: 'rgba(174, 177, 24, 0.06)', // Yellow for average
          opacity: 1,
          borderColor: '#1DB118',
          label: {
            text: 'Average',
            borderColor: 'none',
            style: {
              background: 'transparent'
            }
          }
        },
        {
          x: badTime / 60,
          x2: Math.max(...safeData.map(item => item.avg_time_on_page)) / 60,
          fillColor: 'rgba(255, 222, 215, 0.35)', // Red for bad
          opacity: 1,
          borderColor: '#1DB118',
          label: {
            text: 'Bad',
            borderColor: 'none',
            style: {
              background: 'transparent'
            }
          }
        }
      ]
    }
  }

  return { series, options }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const REGION_STYLES = {
  Europe: {
    lineColor: '#2E6CFF',
    gradientFrom: 'rgba(46, 108, 255, 0.45)',
    gradientTo: 'rgba(46, 108, 255, 0.05)',
    dashArray: 0
  },
  Asia: {
    lineColor: '#EB56FE',
    gradientFrom: 'rgba(235, 86, 254, 0.45)',
    gradientTo: 'rgba(235, 86, 254, 0.05)',
    dashArray: 5
  },
  'North America': {
    lineColor: '#FF6B6B',
    gradientFrom: 'rgba(255, 107, 107, 0.45)',
    gradientTo: 'rgba(255, 107, 107, 0.05)',
    dashArray: 0
  },
  'South America': {
    lineColor: '#4ECDC4',
    gradientFrom: 'rgba(78, 205, 196, 0.45)',
    gradientTo: 'rgba(78, 205, 196, 0.05)',
    dashArray: 5
  },
  Africa: {
    lineColor: '#FFD93D',
    gradientFrom: 'rgba(255, 217, 61, 0.45)',
    gradientTo: 'rgba(255, 217, 61, 0.05)',
    dashArray: 0
  },
  Oceania: {
    lineColor: '#95A5A6',
    gradientFrom: 'rgba(149, 165, 166, 0.45)',
    gradientTo: 'rgba(149, 165, 166, 0.05)',
    dashArray: 5
  },
  'Middle East': {
    lineColor: '#6C5CE7',
    gradientFrom: 'rgba(108, 92, 231, 0.45)',
    gradientTo: 'rgba(108, 92, 231, 0.05)',
    dashArray: 0
  },
  Caribbean: {
    lineColor: '#00B894',
    gradientFrom: 'rgba(0, 184, 148, 0.45)',
    gradientTo: 'rgba(0, 184, 148, 0.05)',
    dashArray: 5
  },
  'Central America': {
    lineColor: '#FD79A8',
    gradientFrom: 'rgba(253, 121, 168, 0.45)',
    gradientTo: 'rgba(253, 121, 168, 0.05)',
    dashArray: 0
  },
  Antarctica: {
    lineColor: '#A8E6CF',
    gradientFrom: 'rgba(168, 230, 207, 0.45)',
    gradientTo: 'rgba(168, 230, 207, 0.05)',
    dashArray: 5
  }
} as const

export const formatPredictiveModelingData = (
  data: PredictiveModelingResponse | null,
  period: string,
  modelingType: string
) => {
  if (
    !data ||
    (!data.historical_data?.length && !data.predicted_data?.length)
  ) {
    return { series: [], options: {} }
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  // const todayTimestamp = today.getTime()

  const getDataPoints = () => {
    switch (modelingType) {
      case 'historical':
        return (
          data.historical_data?.map(point => ({
            x: new Date(point.date).getTime(),
            y: point.value,
            isHistorical: true
          })) ?? []
        )
      case 'predictive':
        return (
          data.predicted_data?.map(point => ({
            x: new Date(point.date).getTime(),
            y: point.value,
            isHistorical: false
          })) ?? []
        )
      default: // both
        return [
          ...(data.historical_data?.map(point => ({
            x: new Date(point.date).getTime(),
            y: point.value,
            isHistorical: true
          })) ?? []),
          ...(data.predicted_data?.map(point => ({
            x: new Date(point.date).getTime(),
            y: point.value,
            isHistorical: false
          })) ?? [])
        ]
    }
  }

  const series = [
    {
      name:
        modelingType === 'historical'
          ? 'Historical Visits'
          : 'Predicted Visits',
      type: 'area',
      data: getDataPoints()
    }
  ]

  // Rest of the options remain same
  const options: ApexOptions = {
    chart: {
      type: 'area',
      height: 350,
      toolbar: {
        show: false
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'straight',
      width: 2,
      colors: ['#7161D2'] // Purple color matching the gradient
    },
    fill: {
      type: 'gradient',
      gradient: {
        shade: 'dark',
        type: 'vertical',
        shadeIntensity: 0.6,
        gradientToColors: ['rgba(113, 97, 210, 0)'], // Transparent purple
        inverseColors: false,
        opacityFrom: 0.6,
        opacityTo: 0.0,
        stops: [-78.77, 95.98],
        colorStops: [
          {
            offset: 0,
            color: 'rgba(113, 97, 210, 0.60)',
            opacity: 0.6
          },
          {
            offset: 100,
            color: 'rgba(113, 97, 210, 0.00)',
            opacity: 0
          }
        ]
      }
    },
    colors: ['#7161D2'], // Purple color for the line
    xaxis: {
      type: 'datetime',
      labels: {
        datetimeFormatter: {
          year: 'yyyy',
          month: "MMM 'yy",
          day: 'dd MMM'
        },
        style: {
          fontSize: '14px',
          fontWeight: 400
        }
      }
    },
    yaxis: {
      title: {
        text: 'Number of Visits',
        style: {
          fontSize: '14px',
          fontWeight: 400
        }
      },
      labels: {
        formatter: value => Math.round(value).toString()
      }
    },
    tooltip: {
      shared: true,
      x: {
        format: 'dd MMM yyyy'
      },
      y: {
        title: {
          formatter: (seriesName, { dataPointIndex, w }) => {
            const dataPoint = w.globals.initialSeries[0].data[dataPointIndex]
            return dataPoint.isHistorical
              ? 'Historical data Visits: '
              : 'Predicted data Visits: '
          }
        },
        formatter: value => Math.round(value).toString()
      }
    },
    legend: {
      position: 'top',
      horizontalAlign: 'right'
    }
  }

  return { series, options }
}

export const formatTimeToFirstByteData = (
  datewiseData: DatewiseData[],
  period: string
) => {
  const categories = datewiseData.map(data => {
    if (period === 'last 7 days') {
      const date = new Date(data.date)
      return date.toLocaleDateString('en-US', { weekday: 'short' })
    }
    return data.date
  })

  const networkTimes = datewiseData.map(item => item.avg_time_network)

  const options: ApexOptions = {
    chart: {
      type: 'area',
      toolbar: {
        show: false
      }
      // animations: {
      //   enabled: false // Disable animations for sharper lines
      // }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'straight',
      width: 2,
      colors: ['#7B6EF6'] // More vibrant purple color
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.45,
        opacityTo: 0.05,
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: '#7B6EF6',
            opacity: 0.45
          },
          {
            offset: 100,
            color: '#7B6EF6',
            opacity: 0.05
          }
        ]
      }
    },
    colors: ['#7B6EF6'],
    xaxis: {
      categories: categories,
      labels: {
        style: {
          colors: '#64748B',
          fontSize: '12px'
        }
      }
      // axisBorder: {
      //   show: false
      // },
      // axisTicks: {
      //   show: false
      // }
    },
    yaxis: {
      // min: 0,
      // max: Math.ceil(Math.max(...networkTimes) + 0.5),
      // tickAmount: 5,
      title: {
        text: 'Average load time',
        style: {
          fontSize: '14px',
          fontWeight: 400
        }
      },
      labels: {
        formatter: (value: number) => `${value.toFixed(1)}s`,
        style: {
          colors: '#64748B',
          fontSize: '12px'
        }
      }
    },
    tooltip: {
      // theme: 'light',
      // x: {
      //   show: true,
      //   formatter: (val: number, opts?: any) => {
      //     return categories[val - 1]
      //   }
      // },
      y: {
        formatter: (value: number) => `${value.toFixed(2)}s`
        //     formatter: (value: number) => `Average load time ${value.toFixed(1)}s`
      }
      //   marker: {
      //     show: true
      //   }
      // },
      // markers: {
      //   size: 0,
      //   hover: {
      //     size: 5,
      //     sizeOffset: 0
      //   }
    }
  }

  const series = [
    {
      name: 'Time to First Byte',
      data: networkTimes
    }
  ]

  return { series, options }
}

// Define the type for filter values
export interface DefaultFilterValues {
  kpi: string
  forecast_days: number
  date_range: string
  region: string
  device_type: string
  traffic_source: string
  location_type: string
  locations: string[]
  user_segment: string
  modeling_data_type: string
}

// Define the default values
export const defaultAnalyticsFilters: DefaultFilterValues = {
  kpi: 'nb_visits',
  forecast_days: 30,
  date_range: 'last30',
  region: '',
  device_type: 'desktop',
  traffic_source: 'direct',
  location_type: '',
  locations: [],
  user_segment: '',
  modeling_data_type: 'predictive, historical'
} as const

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const REGION_STYLES = {
  Europe: {
    lineColor: '#2E6CFF',
    gradientFrom: 'rgba(46, 108, 255, 0.45)',
    gradientTo: 'rgba(46, 108, 255, 0.05)',
    dashArray: 0
  },
  Asia: {
    lineColor: '#EB56FE',
    gradientFrom: 'rgba(235, 86, 254, 0.45)',
    gradientTo: 'rgba(235, 86, 254, 0.05)',
    dashArray: 5
  },
  'North America': {
    lineColor: '#FF6B6B',
    gradientFrom: 'rgba(255, 107, 107, 0.45)',
    gradientTo: 'rgba(255, 107, 107, 0.05)',
    dashArray: 0
  },
  'South America': {
    lineColor: '#4ECDC4',
    gradientFrom: 'rgba(78, 205, 196, 0.45)',
    gradientTo: 'rgba(78, 205, 196, 0.05)',
    dashArray: 5
  },
  Africa: {
    lineColor: '#FFD93D',
    gradientFrom: 'rgba(255, 217, 61, 0.45)',
    gradientTo: 'rgba(255, 217, 61, 0.05)',
    dashArray: 0
  },
  Oceania: {
    lineColor: '#95A5A6',
    gradientFrom: 'rgba(149, 165, 166, 0.45)',
    gradientTo: 'rgba(149, 165, 166, 0.05)',
    dashArray: 5
  },
  'Middle East': {
    lineColor: '#6C5CE7',
    gradientFrom: 'rgba(108, 92, 231, 0.45)',
    gradientTo: 'rgba(108, 92, 231, 0.05)',
    dashArray: 0
  },
  Caribbean: {
    lineColor: '#00B894',
    gradientFrom: 'rgba(0, 184, 148, 0.45)',
    gradientTo: 'rgba(0, 184, 148, 0.05)',
    dashArray: 5
  },
  'Central America': {
    lineColor: '#FD79A8',
    gradientFrom: 'rgba(253, 121, 168, 0.45)',
    gradientTo: 'rgba(253, 121, 168, 0.05)',
    dashArray: 0
  },
  Antarctica: {
    lineColor: '#A8E6CF',
    gradientFrom: 'rgba(168, 230, 207, 0.45)',
    gradientTo: 'rgba(168, 230, 207, 0.05)',
    dashArray: 5
  }
} as const

export const formatPredictiveModelingData = (
  data: PredictiveModelingResponse | null,
  period: string,
  modelingType: string
) => {
  if (
    !data ||
    (!data.historical_data?.length && !data.predicted_data?.length)
  ) {
    return { series: [], options: {} }
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  // const todayTimestamp = today.getTime()

  const getDataPoints = () => {
    switch (modelingType) {
      case 'historical':
        return (
          data.historical_data?.map(point => ({
            x: new Date(point.date).getTime(),
            y: point.value,
            isHistorical: true
          })) ?? []
        )
      case 'predictive':
        return (
          data.predicted_data?.map(point => ({
            x: new Date(point.date).getTime(),
            y: point.value,
            isHistorical: false
          })) ?? []
        )
      default: // both
        return [
          ...(data.historical_data?.map(point => ({
            x: new Date(point.date).getTime(),
            y: point.value,
            isHistorical: true
          })) ?? []),
          ...(data.predicted_data?.map(point => ({
            x: new Date(point.date).getTime(),
            y: point.value,
            isHistorical: false
          })) ?? [])
        ]
    }
  }

  const series = [
    {
      name:
        modelingType === 'historical'
          ? 'Historical Visits'
          : 'Predicted Visits',
      type: 'area',
      data: getDataPoints()
    }
  ]

  // Rest of the options remain same
  const options: ApexOptions = {
    chart: {
      type: 'area',
      height: 350,
      toolbar: {
        show: false
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'straight',
      width: 2,
      colors: ['#7161D2'] // Purple color matching the gradient
    },
    fill: {
      type: 'gradient',
      gradient: {
        shade: 'dark',
        type: 'vertical',
        shadeIntensity: 0.6,
        gradientToColors: ['rgba(113, 97, 210, 0)'], // Transparent purple
        inverseColors: false,
        opacityFrom: 0.6,
        opacityTo: 0.0,
        stops: [-78.77, 95.98],
        colorStops: [
          {
            offset: 0,
            color: 'rgba(113, 97, 210, 0.60)',
            opacity: 0.6
          },
          {
            offset: 100,
            color: 'rgba(113, 97, 210, 0.00)',
            opacity: 0
          }
        ]
      }
    },
    colors: ['#7161D2'], // Purple color for the line
    xaxis: {
      type: 'datetime',
      labels: {
        datetimeFormatter: {
          year: 'yyyy',
          month: "MMM 'yy",
          day: 'dd MMM'
        },
        style: {
          fontSize: '14px',
          fontWeight: 400
        }
      }
    },
    yaxis: {
      title: {
        text: 'Number of Visits',
        style: {
          fontSize: '14px',
          fontWeight: 400
        }
      },
      labels: {
        formatter: value => Math.round(value).toString()
      }
    },
    tooltip: {
      shared: true,
      x: {
        format: 'dd MMM yyyy'
      },
      y: {
        title: {
          formatter: (seriesName, { dataPointIndex, w }) => {
            const dataPoint = w.globals.initialSeries[0].data[dataPointIndex]
            return dataPoint.isHistorical
              ? 'Historical data Visits: '
              : 'Predicted data Visits: '
          }
        },
        formatter: value => Math.round(value).toString()
      }
    },
    legend: {
      position: 'top',
      horizontalAlign: 'right'
    }
  }

  return { series, options }
}

export const formatTimeToFirstByteData = (
  datewiseData: DatewiseData[],
  period: string
) => {
  const categories = datewiseData.map(data => {
    if (period === 'last 7 days') {
      const date = new Date(data.date)
      return date.toLocaleDateString('en-US', { weekday: 'short' })
    }
    return data.date
  })

  const networkTimes = datewiseData.map(item => item.avg_time_network)

  const options: ApexOptions = {
    chart: {
      type: 'area',
      toolbar: {
        show: false
      }
      // animations: {
      //   enabled: false // Disable animations for sharper lines
      // }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'straight',
      width: 2,
      colors: ['#7B6EF6'] // More vibrant purple color
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.45,
        opacityTo: 0.05,
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: '#7B6EF6',
            opacity: 0.45
          },
          {
            offset: 100,
            color: '#7B6EF6',
            opacity: 0.05
          }
        ]
      }
    },
    colors: ['#7B6EF6'],
    xaxis: {
      categories: categories,
      labels: {
        style: {
          colors: '#64748B',
          fontSize: '12px'
        }
      }
      // axisBorder: {
      //   show: false
      // },
      // axisTicks: {
      //   show: false
      // }
    },
    yaxis: {
      // min: 0,
      // max: Math.ceil(Math.max(...networkTimes) + 0.5),
      // tickAmount: 5,
      title: {
        text: 'Average load time',
        style: {
          fontSize: '14px',
          fontWeight: 400
        }
      },
      labels: {
        formatter: (value: number) => `${value.toFixed(1)}s`,
        style: {
          colors: '#64748B',
          fontSize: '12px'
        }
      }
    },
    tooltip: {
      // theme: 'light',
      // x: {
      //   show: true,
      //   formatter: (val: number, opts?: any) => {
      //     return categories[val - 1]
      //   }
      // },
      y: {
        formatter: (value: number) => `${value.toFixed(2)}s`
        //     formatter: (value: number) => `Average load time ${value.toFixed(1)}s`
      }
      //   marker: {
      //     show: true
      //   }
      // },
      // markers: {
      //   size: 0,
      //   hover: {
      //     size: 5,
      //     sizeOffset: 0
      //   }
    }
  }

  const series = [
    {
      name: 'Time to First Byte',
      data: networkTimes
    }
  ]

  return { series, options }
}

// Define the type for filter values
export interface DefaultFilterValues {
  kpi: string
  forecast_days: number
  date_range: string
  region: string
  device_type: string
  traffic_source: string
  location_type: string
  locations: string[]
  user_segment: string
  modeling_data_type: string
}

// Define the default values
export const defaultAnalyticsFilters: DefaultFilterValues = {
  kpi: 'nb_visits',
  forecast_days: 30,
  date_range: 'last30',
  region: '',
  device_type: 'desktop',
  traffic_source: 'direct',
  location_type: '',
  locations: [],
  user_segment: '',
  modeling_data_type: 'predictive, historical'
} as const
