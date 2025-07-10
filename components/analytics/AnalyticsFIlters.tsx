import React, { useEffect, useRef, useState, useCallback } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { analyticsPeriodFilterStates } from '@/utils/constants'
import { analyticsType } from '@/context/analytics-context/types'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { Loader } from 'lucide-react'
import debounce from 'lodash/debounce'
import {
  getAgencyUserData,
  getUserData
} from '@/app/(main)/agency/(auth)/helper'
import { getAllLandingPages } from '@/lib/landing-service'

const AnalyticsFilters = ({
  analyticsType,
  showSubPageDropdown = true,
  onFiltersChange
}: {
  analyticsType?: analyticsType
  showSubPageDropdown?: boolean
  onFiltersChange?: () => void
}) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { landingPages, commonFilters } = analyticsState
  const { selectedLandingPageId, period, funnel_id } = commonFilters
  const [isloadMore, setIsloadMore] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [isOpen, setIsOpen] = useState(false)
  const observerTarget = useRef<HTMLDivElement>(null)
  const selectContentRef = useRef<HTMLDivElement>(null)
  const [isInitialMount, setIsInitialMount] = useState(true)
  const SubPages = selectedLandingPageId
    ? landingPages.pages.find(lp => lp.landingPageId === selectedLandingPageId)
        ?.Page || []
    : []

  // console.log('Landing pages1223', landingPages)

  const fetchLandings = useCallback(async () => {
    if (!landingPages?.pages?.length) {
      const userData = getUserData()
      const { landings, totalCount } = await getAllLandingPages(true, 1, 5)

      if (landings.length > 0) {
        // console.log('kANDINGS ARE AS', landingPages)

        analyticsDispatch({
          type: 'SELECT_LANDING_PAGE',
          payload: {
            selectedLandingPageId: selectedLandingPageId
              ? selectedLandingPageId
              : landings[0]?.landingPageId,
            // funnel_id: funnel_id ? funnel_id : landings[0]?.Page?.[0] || null
            funnel_id: funnel_id
              ? funnel_id
              : landings[0]?.Page?.[0]
                ? {
                    ...landings[0]?.Page?.[0],
                    aiEnhanced: landings[0]?.Page?.[0]?.aiEnhanced ?? false
                  }
                : undefined
          }
        })

        analyticsDispatch({
          type: 'SAVE_LANDINGS',
          payload: {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            pages: landings.map((p: any) => ({
              ...p,
              subAccountId: p.subAccountId || ''
            })),
            pageNumber: 2,
            totalLandings: totalCount
          }
        })
      } else {
        analyticsDispatch({
          type: 'SAVE_LANDINGS',
          payload: { pages: [], pageNumber: 1, totalLandings: totalCount }
        })
      }
    }
  }, [])

  const fetchMoreLandings = useCallback(async () => {
    if (!hasMore || isloadMore) return
    try {
      setIsloadMore(true)
      const userData = getUserData()
      const { landings, totalCount } = await getAllLandingPages(
        true,
        landingPages.pageNumber,
        5
      )
      if (landings.length === 0) {
        setHasMore(false)
      } else {
        analyticsDispatch({
          type: 'APPEND_LANDINGS',
          payload: {
            pages: [...landingPages.pages, ...landings].map(p => ({
              ...p,
              subAccountId: p.subAccountId || ''
            })),
            pageNumber: landingPages.pageNumber + 1,
            totalLandings: totalCount
          }
        })
      }
    } catch (err) {
      console.error('Error fetching more landings:', err)
    } finally {
      setIsloadMore(false)
    }
  }, [landingPages, isloadMore, hasMore])

  useEffect(() => {
    fetchLandings()
  }, [])

  const debouncedFiltersChange = useCallback(
    debounce(callback => {
      callback()
    }, 300),
    []
  )

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const [entry] = entries
        if (entry.isIntersecting) fetchMoreLandings()
      },
      { threshold: 0.1 }
    )

    const current = observerTarget.current
    if (current) observer.observe(current)
    return () => {
      if (current) observer.unobserve(current)
    }
  }, [fetchMoreLandings, hasMore, isloadMore])

  const handleSelectedLandingPageIdChange = async (id: string) => {
    const selected = landingPages.pages.find(p => p.landingPageId === id)
    const firstSubPage = selected?.Page?.[0]

    analyticsDispatch({
      type: 'SELECT_LANDING_PAGE',
      payload: {
        selectedLandingPageId: id,
        funnel_id: firstSubPage
      }
    })
  }

  const handlePeriodChange = (value: string) => {
    // console.log("handlePeriodChange value==>", value)
    if (!analyticsType) return
    analyticsDispatch({
      type: 'SELECT_LANDING_PAGE',
      payload: {
        period: value
      }
    })
  }

  useEffect(() => {
    if (isInitialMount) {
      setIsInitialMount(false)
      return
    }

    if (
      onFiltersChange &&
      selectedLandingPageId &&
      (period || funnel_id?.pageId)
    ) {
      debouncedFiltersChange(onFiltersChange)
    }
  }, [period, funnel_id?.pageId, selectedLandingPageId])

  const getPeriodFilterStates = () => {
    return analyticsPeriodFilterStates.filter(period => period !== 'last year')
  }

  useEffect(() => {
    if (
      isOpen &&
      landingPages?.pages?.length &&
      typeof landingPages.totalLandings === 'number' &&
      landingPages.pages.length < landingPages.totalLandings
    ) {
      fetchMoreLandings()
    }
  }, [isOpen])

  return (
    <div className='flex flex-wrap items-center gap-2 py-4'>
      <Select
        value={selectedLandingPageId}
        onValueChange={handleSelectedLandingPageIdChange}
        onOpenChange={setIsOpen}
      >
        <SelectTrigger className='w-[240px]'>
          <SelectValue placeholder='Select Landing Page ' />
        </SelectTrigger>
        <SelectContent className='w-[240px]' ref={selectContentRef}>
          {landingPages.pages.map(page => (
            <SelectItem key={page.landingPageId} value={page.landingPageId}>
              {page?.name}
            </SelectItem>
          ))}
          <div ref={observerTarget} className='h-2 w-full'>
            {isloadMore && (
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
          onValueChange={value => {
            const selectedPage = SubPages.find(page => page.pageId === value)
            if (selectedPage) {
              analyticsDispatch({
                type: 'SELECT_LANDING_PAGE',
                payload: {
                  funnel_id: selectedPage
                }
              })
            }
          }}
          value={funnel_id?.pageId || ''}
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
                No pages found
              </div>
            ) : (
              SubPages.map(page => (
                <SelectItem key={page.pageId} value={page.pageId}>
                  {page.pageName}
                </SelectItem>
              ))
            )}
          </SelectContent>
        </Select>
      )}

      {analyticsType && (
        <Select value={period} onValueChange={handlePeriodChange}>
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

export default AnalyticsFilters
