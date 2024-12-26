import {
  type CountryRegionalMapData,
  ResponseClickStreams,
  ResponseDropDownAnalysis,
  ResponsePredictiveModeling,
  ResponseRegionalMapData,
  ResponseUserBehaviourAnalysis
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
    }
    clickStream: {
      isFetching: boolean
      clickStramData: ClickStreamData[]
      clickStreamAnalyticData: ResponseClickStreams
      filters: ClickStreamFilter
    }
    userBehaviourAnalysis: {
      isFetching: boolean
      userBehaviourAnalysisData: ResponseUserBehaviourAnalysis[]
      filters: UserBehaviorAnalysisFilter
    }
    dropDownAnalysis: {
      isFetching: boolean
      dropDownAnalysisData: ResponseDropDownAnalysis[]
      filters: dropDownAnalysisFilter
    }
    predictiveModeling: {
      isFetching: boolean
      predictiveModelingData: ResponsePredictiveModeling
    }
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

export interface Graph {
  exit_rate: string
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
  device_type: string
  user_segment: string
  location_type: string
  location: string
}

export type UserBehaviorAnalysisFilter = SpeedPerformanceFilter

export const dropDownAnalysisFilter: dropDownAnalysisFilter = {
  funnel_id: -1,
  period: 'last 7 days',
  device_type: device_type.desktop,
  traffic_source: '',
  user_segment: '',
  kpi: ''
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
  date: 'today',
  filter_limit: -1,
  expanded: 1,
  type: 'page',
  device_type: device_type.desktop
}

export const userBehaviorFilterInitialState = speedPerformanceInitialState

export const regionalMapFilter: RegionalMapFilter = {
  device_type: 'desktop',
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
      filters: clickStreamFilter
    },
    userBehaviourAnalysis: {
      isFetching: true,
      userBehaviourAnalysisData: [],
      filters: userBehaviorFilterInitialState
    },
    dropDownAnalysis: {
      isFetching: true,
      dropDownAnalysisData: [],
      filters: dropDownAnalysisFilter
    },
    predictiveModeling: {
      isFetching: true,
      predictiveModelingData: {
        forecast_days: 0,
        last_trained: '',
        metric: '',
        predictions: []
      }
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
        | { graphType: 'clickStream'; filters: Partial<ClickStreamFilter> }
        | {
            graphType: 'userBehaviourAnalysis'
            filters: Partial<UserBehaviorAnalysisFilter>
          }
        | {
            graphType: 'dropDownAnalysis'
            filters: Partial<dropDownAnalysisFilter>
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
      type: 'SET_USER_BEHAVIOUR_ANALYSIS_DATA'
      paylaod: ResponseUserBehaviourAnalysis[]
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
      payload: ResponsePredictiveModeling
    }
  | {
      type: 'UPDATE_FILTERS_FOR_ALL'
      payload:
        | Partial<SpeedPerformanceFilter>
        | Partial<UserBehaviorAnalysisFilter>
        | Partial<ClickStreamFilter>
        | Partial<dropDownAnalysisFilter>
    }
  | {
      type: 'CLEAR_FILTERS_FOR_ALL'
    }
  | {
      type: 'SET_REGIONAL_MAP_DATA'
      payload: ResponseRegionalMapData[]
    }
  | { type: 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA'; payload: Graph[] }

export type analyticsType =
  | 'speed_performance'
  | 'clickStream'
  | 'userBehaviourAnalysis'
  | 'dropDownAnalysis'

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
  isFetching: boolean
  filters: SpeedPerformanceFilter
}) => {
  const { data = [], filters } = impact_on_user_engagement
  const safeData = Array.isArray(data) ? data : []

  // Determine location display text
  const getLocationText = () => {
    if (filters.locations?.length) {
      return filters.locations.join(', ')
    }
    return 'World Wide'
  }

  // Calculate max time from data for x-axis (convert to minutes)
  const maxTimeInSeconds = Math.max(
    ...safeData.map(item => item.avg_time_on_page)
  )
  const maxTimeInMinutes = maxTimeInSeconds / 60
  // Round up to nearest multiple of 0.5 minutes
  const roundedMaxMinutes = Math.ceil(maxTimeInMinutes / 0.5) * 0.5

  const series = [
    {
      name: 'Drop off rate',
      data: safeData.map(item => ({
        x: item.avg_time_on_page / 60, // Convert to minutes for display
        originalSeconds: item.avg_time_on_page, // Keep original seconds for tooltip
        y: item.exit_rate ? parseFloat(item.exit_rate.replace('%', '')) : 0
      }))
    }
  ]

  const options: ApexOptions = {
    chart: {
      type: 'scatter',
      height: 350,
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
      xaxis: {
        lines: {
          show: true
        }
      },
      yaxis: {
        lines: {
          show: true
        }
      },
      padding: {
        top: 0,
        right: 20,
        bottom: 0,
        left: 20
      }
    },
    xaxis: {
      min: 0,
      max: roundedMaxMinutes,
      tickAmount: roundedMaxMinutes * 2 + 1, // To get intervals of 0.5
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
      custom: function ({ seriesIndex, dataPointIndex, w }) {
        const data = w.config.series[seriesIndex].data[dataPointIndex]
        return `
           <div class="p-2">
            <div class="flex flex-col gap-1">
              <div class="flex items-center gap-2">
                <span class="text-sm font-bold">${getLocationText()}</span>
              </div>
              <div class="flex items-center gap-2">
                <div style="width: 8px; height: 8px; border-radius: 50%; background-color: #9B56FE; display: inline-block;"></div>
                <span>Drop off rate <span class="font-bold">${data.y}% at ${data.originalSeconds}s</span></span>
              </div>
            </div>
          </div>
        `
      }
    }
  }

  return { series, options }
}
