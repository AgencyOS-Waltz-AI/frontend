import React, { useMemo } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
// import { LandingPage } from '@prisma/client'
import { analyticsType } from '@/context/analytics-context/types'
import { analyticsPeriodFilterStates } from '@/utils/constants'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { LandingPage } from '@prisma/client'
import Button from '@/components/ui/Button'

// import { SlidersHorizontal } from 'lucide-react'
export interface LandingSubPageData {
  pageId: string
  pageName: string
  pageDescription: string
  landingPageId: string
  siteHsrId: number
  funnelId: number
  status: boolean
  aiEnhanced: boolean
}
export interface ExtendedLandingPage extends LandingPage {
  Page?: Array<{
    pageId: string
    pageName: string
    pageDescription: string
    landingPageId: string
    siteHsrId: number
    funnelId: number
    status: boolean
    aiEnhanced: boolean
  }>
}

interface IAnalyticsFilters {
  heading?: string
  hideFilters: boolean
  analyticsType?: analyticsType
  landingPages: ExtendedLandingPage[]
  selectedLandingPageId: string
  handleSelectedlandingPageIdChange: (selectedLandingPageId: string) => void
  isFetching: boolean
  showSubPageDropdown?: boolean
  fetchMoreLandings: () => Promise<void>
  isFetchingLandingPages?: boolean
  totalLandings?: number
}

const AnalyticsFIlters = ({
  hideFilters,
  analyticsType,
  heading,
  handleSelectedlandingPageIdChange,
  isFetching,
  landingPages,
  selectedLandingPageId,
  showSubPageDropdown = true,
  fetchMoreLandings,
  isFetchingLandingPages,
  totalLandings
}: IAnalyticsFilters) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()

  const { analytics } = analyticsState
  const isAnyAnalyticsLoading = useMemo(() => {
    return (
      analytics.clickStream.isFetching ||
      analytics.speed_performance.isFetching ||
      analytics.userBehaviourAnalysis.isFetching ||
      analytics.userBehaviourAnalysisHoverEngagement.isFetching ||
      analytics.userBehaviourAnalysisHeatmap.isFetching ||
      analytics.userBehaviourAnalysisTimeOnPage.isFetching ||
      analytics.userBehaviourAnalysisScrollDepth.isFetching ||
      analytics.dropDownAnalysis.isFetching ||
      analytics.reginalMap.isFetching ||
      analytics.predictive_modeling.isFetching ||
      analytics.dropOffByTrafficType.isFetching ||
      analytics.dropOffByVisitorType.isFetching ||
      analytics.dropOffOverTime.isFetching ||
      analytics.dropOffPercentage.isFetching
    )
  }, [analytics])

  const getPeriodFilterStates = () => {
    if (
      analyticsType === 'predictive_modeling' &&
      heading === 'Predictive/Historical analysis'
    ) {
      return analyticsPeriodFilterStates
    }
    return analyticsPeriodFilterStates.filter(period => period !== 'last year')
  }

  const handlePeriodChange = (value: string) => {
    let payload = null

    if (analyticsType === 'reginalMap') {
      analyticsDispatch({
        type: 'UPDATE_FILTERS',
        payload: {
          graphType: 'reginalMap',
          filters: { period: value }
        }
      })
    }

    if (analyticsType === 'speed_performance')
      payload = {
        graphType: analyticsType,
        filters: { period: value }
      }
    if (analyticsType === 'clickStream')
      payload = {
        graphType: analyticsType,
        filters: { period: value }
      }
    if (analyticsType === 'userBehaviourAnalysis') {
      payload = {
        graphType: analyticsType,
        filters: { period: value }
      }
      analyticsDispatch({
        type: 'UPDATE_FILTERS',
        payload: {
          graphType: 'userBehaviourAnalysisHoverEngagement',
          filters: { period: value }
        }
      })
      analyticsDispatch({
        type: 'UPDATE_FILTERS',
        payload: {
          graphType: 'userBehaviourAnalysisHeatmap',
          filters: { period: value }
        }
      })
      analyticsDispatch({
        type: 'UPDATE_FILTERS',
        payload: {
          graphType: 'userBehaviourAnalysisTimeOnPage',
          filters: { period: value }
        }
      })
      analyticsDispatch({
        type: 'UPDATE_FILTERS',
        payload: {
          graphType: 'userBehaviourAnalysisScrollDepth',
          filters: { period: value }
        }
      })
    }
    if (analyticsType === 'predictive_modeling')
      payload = {
        graphType: analyticsType,
        filters: { period: value }
      }

    if (analyticsType === 'dropDownAnalysis') {
      if (heading === 'Analytics') {
        analyticsDispatch({
          type: 'UPDATE_FILTERS',
          payload: {
            graphType: 'reginalMap',
            filters: { period: value }
          }
        })

        analyticsDispatch({
          type: 'UPDATE_FILTERS',
          payload: {
            graphType: 'speed_performance',
            filters: { period: value }
          }
        })
        analyticsDispatch({
          type: 'UPDATE_FILTERS',
          payload: {
            graphType: 'userBehaviourAnalysis',
            filters: { period: value }
          }
        })

        analyticsDispatch({
          type: 'UPDATE_FILTERS',
          payload: {
            graphType: 'predictive_modeling',
            filters: { period: value }
          }
        })

        analyticsDispatch({
          type: 'UPDATE_FILTERS',
          payload: {
            graphType: 'clickStream',
            filters: { period: value }
          }
        })
      }

      payload = {
        graphType: analyticsType,
        filters: { period: value }
      }
      analyticsDispatch({
        type: 'UPDATE_FILTERS',
        payload: {
          graphType: 'dropOffOverTime',
          filters: { period: value }
        }
      })
      analyticsDispatch({
        type: 'UPDATE_FILTERS',
        payload: {
          graphType: 'dropOffByTrafficType',
          filters: { period: value }
        }
      })

      analyticsDispatch({
        type: 'UPDATE_FILTERS',
        payload: {
          graphType: 'dropOffByVisitorType',
          filters: { period: value }
        }
      })

      analyticsDispatch({
        type: 'UPDATE_FILTERS',
        payload: {
          graphType: 'dropOffPercentage',
          filters: { period: value }
        }
      })
    }

    if (payload && analyticsType) {
      analyticsDispatch({
        type: 'UPDATE_FILTERS',
        payload
      })
    }
  }

  const selectedLandingPage =
    landingPages?.length > 0
      ? landingPages?.find(
          page => page?.landingPageId === selectedLandingPageId
        )
      : null
  const SubPages =
    selectedLandingPage && selectedLandingPage?.Page
      ? selectedLandingPage?.Page?.map(page => {
          return page
        })
      : []

  return (
    <div className='flex items-center gap-2 py-4'>
      <Select
        defaultValue=''
        onValueChange={value => {
          if (!isAnyAnalyticsLoading && !isFetchingLandingPages) {
            handleSelectedlandingPageIdChange(value)
          }
        }}
        value={selectedLandingPageId}
        disabled={
          isAnyAnalyticsLoading ||
          isFetching ||
          landingPages.length <= 0 ||
          isFetchingLandingPages
        }
      >
        <SelectTrigger className='w-[240px]'>
          <SelectValue placeholder='Landing name' />
        </SelectTrigger>
        <SelectContent>
          {landingPages.map(landingPage => (
            <SelectItem
              key={landingPage.landingPageId}
              value={landingPage.landingPageId}
              disabled={isAnyAnalyticsLoading}
            >
              {landingPage.name}
            </SelectItem>
          ))}
          {totalLandings !== undefined && totalLandings > 0 && (
            <Button
              variant='ghost'
              onClick={e => {
                e.preventDefault()
                fetchMoreLandings()
              }}
              style={{ width: '100%' }}
              className='mt-2 w-full text-sm'
              disabled={isFetchingLandingPages || isAnyAnalyticsLoading}
            >
              {isFetchingLandingPages ? 'Loading...' : 'Load More'}
            </Button>
          )}
        </SelectContent>
      </Select>
      {showSubPageDropdown && (
        <Select
          defaultValue=''
          onValueChange={value => {
            const selectedPage = SubPages?.find(page => page?.pageId === value)
            if (selectedPage) {
              analyticsDispatch({
                type: 'UPDATE_FUNNEL_ID_FILTER',
                payload: {
                  funnel_id: selectedPage
                }
              })
            }
          }}
          value={analytics.dropOffPercentage?.filters?.funnel_id?.pageId || ''}
          disabled={
            isFetching || SubPages?.length <= 0 || isAnyAnalyticsLoading
          }
        >
          <SelectTrigger className='w-[240px]'>
            <SelectValue placeholder='Select Page' />
          </SelectTrigger>
          <SelectContent>
            {SubPages?.map((page: LandingSubPageData) => (
              <SelectItem
                key={page?.pageId}
                value={page?.pageId?.toString()}
                disabled={isAnyAnalyticsLoading}
              >
                {page?.pageName || 'Untitled Page'}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
      {!hideFilters && analyticsType && (
        <Select
          defaultValue={analyticsPeriodFilterStates[1]}
          onValueChange={handlePeriodChange}
          value={analytics[analyticsType].filters.period}
          disabled={
            analytics[analyticsType].isFetching || isAnyAnalyticsLoading
          }
        >
          <SelectTrigger className='w-[240px]'>
            <SelectValue placeholder='Period' />
          </SelectTrigger>
          <SelectContent>
            {getPeriodFilterStates().map(value => (
              <SelectItem
                key={value}
                value={value}
                disabled={isAnyAnalyticsLoading}
              >
                {value}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </div>
  )
}

export default AnalyticsFIlters
