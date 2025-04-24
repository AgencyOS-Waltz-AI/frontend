import React, { useEffect, useRef, useState } from 'react'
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
import { Loader } from 'lucide-react'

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
  landingPages,
  selectedLandingPageId,
  showSubPageDropdown = true,
  fetchMoreLandings,
  isFetchingLandingPages,
  isFetching,
  totalLandings
}: IAnalyticsFilters) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { analytics } = analyticsState
  // const isAnyAnalyticsLoading = useMemo(() => {
  //   return (
  //     analytics.clickStream.isFetching ||
  //     analytics.speed_performance.isFetching ||
  //     analytics.userBehaviourAnalysis.isFetching ||
  //     analytics.userBehaviourAnalysisHoverEngagement.isFetching ||
  //     analytics.userBehaviourAnalysisHeatmap.isFetching ||
  //     analytics.userBehaviourAnalysisTimeOnPage.isFetching ||
  //     analytics.userBehaviourAnalysisScrollDepth.isFetching ||
  //     analytics.dropDownAnalysis.isFetching ||
  //     analytics.reginalMap.isFetching ||
  //     analytics.predictive_modeling.isFetching ||
  //     analytics.dropOffByTrafficType.isFetching ||
  //     analytics.dropOffByVisitorType.isFetching ||
  //     analytics.dropOffOverTime.isFetching ||
  //     analytics.dropOffPercentage.isFetching
  //   )
  // }, [analytics])

  const observerTarget = useRef<HTMLDivElement>(null)
  const selectContentRef = useRef<HTMLDivElement>(null)
  const [canLoadMore, setCanLoadMore] = useState(true)

  useEffect(() => {
    if (isFetchingLandingPages || !canLoadMore) return

    const content = selectContentRef.current
    if (!content) return
    const hasScrollbar = content.scrollHeight > content.clientHeight
    if (
      !hasScrollbar &&
      totalLandings !== undefined &&
      landingPages.length < totalLandings
    ) {
      fetchMoreLandings()
    }

    if (totalLandings !== undefined && landingPages.length >= totalLandings) {
      setCanLoadMore(false)
    }
  }, [
    landingPages,
    isFetchingLandingPages,
    totalLandings,
    fetchMoreLandings,
    canLoadMore
  ])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const [entry] = entries
        if (
          entry.isIntersecting &&
          !isFetchingLandingPages &&
          totalLandings !== undefined &&
          landingPages.length < totalLandings
        ) {
          fetchMoreLandings()
        }
      },
      { threshold: 0.1 }
    )

    const currentTarget = observerTarget.current
    if (currentTarget) {
      observer.observe(currentTarget)
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget)
      }
    }
  }, [
    fetchMoreLandings,
    isFetchingLandingPages,
    totalLandings,
    landingPages.length
  ])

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

    if (analyticsType === 'userBehaviourAnalysisHeatmap') {
      analyticsDispatch({
        type: 'UPDATE_FILTERS',
        payload: {
          graphType: 'userBehaviourAnalysisHeatmap',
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
          handleSelectedlandingPageIdChange(value)
        }}
        value={selectedLandingPageId}
      >
        <SelectTrigger className='w-[240px]'>
          <SelectValue placeholder='Select Landing Page' />
        </SelectTrigger>
        <SelectContent className='w-[240px]' ref={selectContentRef}>
          {landingPages.map(landingPage => (
            <SelectItem
              className='truncate'
              key={landingPage.landingPageId}
              value={landingPage.landingPageId}
            >
              {landingPage.name}
            </SelectItem>
          ))}
          {landingPages.length === 0 && isFetching && (
            <div className='flex items-center justify-center gap-2 pt-2'>
              <Loader size={16} className='animate-spin text-[#BED1FF80]' />
              <span className='text-sm text-gray-500'>
                Loading Landing Pages
              </span>
            </div>
          )}

          {landingPages.length === 0 && !isFetching && (
            <div className='py-2 text-center text-sm text-gray-500'>
              No landing pages found
            </div>
          )}
          <div ref={observerTarget} className='h-2 w-full'>
            {isFetchingLandingPages && landingPages.length > 0 && (
              <div className='flex items-center justify-center gap-2 pb-2'>
                <Loader size={16} className='animate-spin text-[#BED1FF80]' />
                <span className='text-sm text-gray-500'>Loading More...</span>
              </div>
            )}
          </div>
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
        >
          <SelectTrigger className='w-[240px]'>
            <SelectValue placeholder='Select Page' />
          </SelectTrigger>
          <SelectContent className='w-[240px]'>
            {!selectedLandingPageId ? (
              <div className='py-2 text-center text-sm text-gray-500'>
                Select Landing Page First
              </div>
            ) : SubPages.length === 0 ? (
              <div className='py-2 text-center text-sm text-gray-500'>
                No pages found for this landing page
              </div>
            ) : (
              SubPages.map((page: LandingSubPageData) => (
                <SelectItem
                  className='truncate'
                  key={page?.pageId}
                  value={page?.pageId?.toString()}
                >
                  {page?.pageName || 'Untitled Page'}
                </SelectItem>
              ))
            )}
          </SelectContent>
        </Select>
      )}
      {!hideFilters && analyticsType && (
        <Select
          defaultValue={analyticsPeriodFilterStates[1]}
          onValueChange={handlePeriodChange}
          value={analytics[analyticsType].filters.period}
        >
          <SelectTrigger className='w-[240px]'>
            <SelectValue placeholder='Period' />
          </SelectTrigger>
          <SelectContent>
            {getPeriodFilterStates().map(value => (
              <SelectItem key={value} value={value}>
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
