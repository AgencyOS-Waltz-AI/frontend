import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { LandingPage } from '@prisma/client'
import { analyticsType } from '@/context/analytics-context/types'
import { analyticsPeriodFilterStates } from '@/utils/constants'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
// import { SlidersHorizontal } from 'lucide-react'

interface IAnalyticsFilters {
  hideFilters: boolean
  analyticsType?: analyticsType
  landingPages: (LandingPage & { subAccountId: string })[]
  selectedLandingPageId: string
  handleSelectedlandingPageIdChange: (selectedLandingPageId: string) => void
  isFetching: boolean
}

const AnalyticsFIlters = ({
  hideFilters,
  analyticsType,
  handleSelectedlandingPageIdChange,
  isFetching,
  landingPages,
  selectedLandingPageId
}: IAnalyticsFilters) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()

  const { analytics } = analyticsState

  const handlePeriodChange = (value: string) => {
    let payload = null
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
  return (
    <div className='flex items-center gap-2 py-4'>
      <Select
        defaultValue=''
        onValueChange={value => handleSelectedlandingPageIdChange(value)}
        value={selectedLandingPageId}
        disabled={isFetching || landingPages.length <= 0}
      >
        <SelectTrigger className='w-[240px]'>
          <SelectValue placeholder='Landing name' />
        </SelectTrigger>
        <SelectContent>
          {landingPages.map(landingPage => (
            <SelectItem
              key={landingPage.landingPageId}
              value={landingPage.landingPageId}
            >
              {landingPage.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {!hideFilters && analyticsType && (
        <Select
          defaultValue={analyticsPeriodFilterStates[0]}
          onValueChange={handlePeriodChange}
          value={analytics[analyticsType].filters.period}
          disabled={analytics[analyticsType].isFetching}
        >
          <SelectTrigger className='w-[240px]'>
            <SelectValue placeholder='Period' />
          </SelectTrigger>
          <SelectContent>
            {analyticsPeriodFilterStates.map(value => (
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
