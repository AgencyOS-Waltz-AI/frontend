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
import useEarlyLandingPagesFetch from '@/hooks/business-logic-hooks/useEarlyLandingPageFetch'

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
  hideFilters: boolean
  analyticsType?: analyticsType
  heading?: string
  handleSelectedlandingPageIdChange: (selectedLandingPageId: string) => void
  selectedLandingPageId: string
  showSubPageDropdown?: boolean
  isSubpagesLoading: boolean
  isFetching: boolean
  isLandingPagesLoading: boolean
}

const AnalyticsFIlters = ({
  hideFilters,
  analyticsType,
  heading,
  handleSelectedlandingPageIdChange,
  selectedLandingPageId,
  showSubPageDropdown = true,
  isSubpagesLoading = false
}: IAnalyticsFilters) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { analytics } = analyticsState

  const {
    earlyLandingPages,
    isEarlyLandingPagesLoading,
    fetchMoreEarlyLandingPages,
    hasMoreEarlyLandingPages
  } = useEarlyLandingPagesFetch()

  const displayLandingPages = earlyLandingPages
  const isLoadingLandingPages = isEarlyLandingPagesLoading

  const sentinelRef = useRef<HTMLDivElement>(null)
  const [isSelectOpen, setIsSelectOpen] = useState(false)
  const observerRef = useRef<IntersectionObserver | null>(null)
  const mutationObserverRef = useRef<MutationObserver | null>(null)

  useEffect(() => {
    if (isSelectOpen && sentinelRef.current) {
      // Clean up previous observers
      if (observerRef.current) observerRef.current.disconnect()
      if (mutationObserverRef.current) mutationObserverRef.current.disconnect()

      // Create new intersection observer
      observerRef.current = new IntersectionObserver(
        entries => {
          if (entries[0].isIntersecting) {
            if (!isEarlyLandingPagesLoading && hasMoreEarlyLandingPages) {
              fetchMoreEarlyLandingPages()
            }
          }
        },
        {
          root: document.querySelector('[data-radix-select-viewport]'),
          threshold: 0.1,
          rootMargin: '20px'
        }
      )

      observerRef.current.observe(sentinelRef.current)

      // Setup mutation observer to detect when dropdown closes
      const content = document.querySelector('[data-radix-select-content]')
      if (content) {
        mutationObserverRef.current = new MutationObserver(mutations => {
          for (const mutation of mutations) {
            if (
              mutation.type === 'attributes' &&
              mutation.attributeName === 'data-state' &&
              (mutation.target as HTMLElement).getAttribute('data-state') ===
                'closed'
            ) {
              if (observerRef.current) observerRef.current.disconnect()
              if (mutationObserverRef.current)
                mutationObserverRef.current.disconnect()
              setIsSelectOpen(false)
            }
          }
        })

        mutationObserverRef.current.observe(content, { attributes: true })
      }
    }

    return () => {
      if (observerRef.current) observerRef.current.disconnect()
      if (mutationObserverRef.current) mutationObserverRef.current.disconnect()
    }
  }, [
    isSelectOpen,
    isEarlyLandingPagesLoading,
    hasMoreEarlyLandingPages,
    fetchMoreEarlyLandingPages
  ])

  const handleOpenChange = (open: boolean) => {
    setIsSelectOpen(open)
  }

  // const handleOpenChange = (open: boolean) => {
  //   if (open) {
  //     setTimeout(() => {
  //       if (sentinelRef.current) {
  //         const observer = new IntersectionObserver(
  //           entries => {
  //             if (entries[0].isIntersecting) {
  //               // Only use the early landing pages fetch mechanism
  //               if (!isEarlyLandingPagesLoading && hasMoreEarlyLandingPages) {
  //                 fetchMoreEarlyLandingPages()
  //               }
  //             }
  //           },
  //           {
  //             root: document.querySelector('[data-radix-select-viewport]'),
  //             threshold: 0.1,
  //             rootMargin: '20px'
  //           }
  //         )

  //         observer.observe(sentinelRef.current)

  //         const content = document.querySelector('[data-radix-select-content]')
  //         if (content) {
  //           const mutationObserver = new MutationObserver(mutations => {
  //             for (const mutation of mutations) {
  //               if (
  //                 mutation.type === 'attributes' &&
  //                 mutation.attributeName === 'data-state' &&
  //                 (mutation.target as HTMLElement).getAttribute(
  //                   'data-state'
  //                 ) === 'closed'
  //               ) {
  //                 observer.disconnect()
  //                 mutationObserver.disconnect()
  //               }
  //             }
  //           })

  //           mutationObserver.observe(content, { attributes: true })
  //         }
  //       }
  //     }, 500)
  //   }
  // }

  useEffect(() => {
    if (selectedLandingPageId) {
      const selectedLanding = displayLandingPages.find(
        page => page?.landingPageId === selectedLandingPageId
      )

      // If we have a selected landing page with subpages
      if (selectedLanding?.Page?.length) {
        const firstSubpage = selectedLanding.Page[0]

        // Only update if there's no already selected subpage or the landing page changed
        if (
          !analytics.dropOffPercentage?.filters?.funnel_id?.pageId ||
          analytics.dropOffPercentage?.filters?.funnel_id?.landingPageId !==
            selectedLandingPageId
        ) {
          analyticsDispatch({
            type: 'UPDATE_FUNNEL_ID_FILTER',
            payload: {
              funnel_id: firstSubpage
            }
          })
        }
      }
    }
  }, [
    selectedLandingPageId,
    displayLandingPages,
    analyticsDispatch,
    analytics.dropOffPercentage?.filters?.funnel_id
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
    displayLandingPages?.length > 0
      ? displayLandingPages?.find(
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

          // Auto-select the first subpage when landing page changes
          const selectedLanding = displayLandingPages.find(
            page => page?.landingPageId === value
          )

          if (selectedLanding?.Page?.length) {
            const firstSubpage = selectedLanding.Page[0]
            analyticsDispatch({
              type: 'UPDATE_FUNNEL_ID_FILTER',
              payload: {
                funnel_id: firstSubpage
              }
            })
          }
        }}
        value={selectedLandingPageId}
        onOpenChange={handleOpenChange}
      >
        <SelectTrigger className='w-[240px]'>
          <SelectValue placeholder='Select Landing Page' />
        </SelectTrigger>
        <SelectContent className='w-[240px]' style={{ maxHeight: '300px' }}>
          {isLoadingLandingPages && displayLandingPages.length === 0 ? (
            <div className='flex items-center justify-center pt-2 text-sm text-gray-500'>
              Loading landing pages...
            </div>
          ) : displayLandingPages.length > 0 ? (
            <>
              {/* Ensure we use defaultChecked={false} for correct checkmark behavior */}
              {displayLandingPages.map(landingPage => (
                <SelectItem
                  className='truncate'
                  key={landingPage.landingPageId}
                  value={landingPage.landingPageId}
                >
                  {landingPage.name}
                </SelectItem>
              ))}

              {/* Show loading indicator for more pages only if we already have some */}
              {isEarlyLandingPagesLoading && (
                <div className='py-2 text-center text-sm text-gray-500'>
                  Loading more...
                </div>
              )}
            </>
          ) : (
            <div className='p-4 text-sm text-gray-500'>
              No landing pages found
            </div>
          )}

          {/* Sentinel element for infinite scroll */}
          <div
            ref={sentinelRef}
            style={{ height: '10px' }}
            id='load-more-sentinel'
          />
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
            {SubPages.length > 0 ? (
              SubPages?.map((page: LandingSubPageData) => (
                <SelectItem
                  className='truncate'
                  key={page?.pageId}
                  value={page?.pageId?.toString()}
                >
                  {page?.pageName || 'Untitled Page'}
                </SelectItem>
              ))
            ) : (
              <div className='p-4 text-sm text-gray-500'>
                {isSubpagesLoading
                  ? 'Loading subpages...'
                  : 'First Select Landing Page'}
              </div>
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
