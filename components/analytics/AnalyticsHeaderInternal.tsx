import { type LandingPage } from '@prisma/client'
import { Separator } from '../ui/separator'
import AnalyticsFIlters from './AnalyticsFIlters'
import { analyticsType } from '@/context/analytics-context/types'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { useState } from 'react'
import AnalyticsFilterModal, {
  IDialogFilterState
} from './AnalyticsFilterModal'
import AnalyticsFilterButton from './AnalyticsFilterButton'
import SelectedFilters from './SelectedFilters'

interface IAnalyticsHeaderInternal {
  hideFilters?: boolean
  analyticsType?: analyticsType
  heading: string
  landingPages: (LandingPage & { subAccountId: string })[]
  selectedLandingPageId: string
  handleSelectedlandingPageIdChange: (selectedLandingPageId: string) => void
  isFetching: boolean
  isUserBehaviourFilter?: boolean
  showFilterButton?: boolean
  isSpeedPerformanceFilter?: boolean
  isDropOffAnalysisFilter?: boolean
}

export default function AnalyticsHeaderInternal({
  analyticsType,
  hideFilters = false,
  heading,
  landingPages,
  selectedLandingPageId,
  handleSelectedlandingPageIdChange,
  isFetching,
  isUserBehaviourFilter,
  showFilterButton,
  isSpeedPerformanceFilter,
  isDropOffAnalysisFilter
}: IAnalyticsHeaderInternal) {
  const { analyticsDispatch } = useAnalytics()
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)
  const handleFilterClick = () => {
    setIsFilterModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsFilterModalOpen(false)
  }

  const handleApplyFilters = (filters: IDialogFilterState) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS_FOR_ALL',
      payload: {
        ...filters
      }
    })
    setIsFilterModalOpen(false)
  }

  const handleClearFilters = () => {
    analyticsDispatch({
      type: 'CLEAR_FILTERS_FOR_ALL'
    })
    setIsFilterModalOpen(false)
  }
  return (
    <div>
      <div className='flex items-center justify-between'>
        <h1 className='mb-6 text-4xl font-semibold text-gray-900'>{heading}</h1>
      </div>
      <Separator />
      <div className='item-center flex gap-4' style={{ alignItems: 'center' }}>
        <AnalyticsFIlters
          analyticsType={analyticsType}
          hideFilters={hideFilters}
          handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
          isFetching={isFetching}
          landingPages={landingPages}
          selectedLandingPageId={selectedLandingPageId}
        />
        {showFilterButton && (
          <>
            <AnalyticsFilterButton
              onClick={handleFilterClick}
              disabled={isFetching}
              analyticsType={analyticsType}
            />
            {analyticsType && <SelectedFilters analyticsType={analyticsType} />}
          </>
        )}
      </div>
      <AnalyticsFilterModal
        isOpen={isFilterModalOpen}
        onClose={handleCloseModal}
        onApply={handleApplyFilters}
        onClear={handleClearFilters}
        isUserBehaviourFilter={isUserBehaviourFilter}
        isSpeedPerformanceFilter={isSpeedPerformanceFilter}
        analyticsType={analyticsType}
        isDropOffAnalysisFilter={isDropOffAnalysisFilter}
      />

      {/* <Button
          variant='ghost'
          className='flex items-center gap-2 border border-input text-gray-500 hover:bg-gray-100'
        >
          <SlidersHorizontal className='h-5 w-5' />
          Filter
        </Button>

        <Button className='flex items-center gap-2 rounded-full bg-[#4F46E5] px-4 text-white hover:bg-[#4338CA]'>
          <ExternalLink className='h-5 w-5' />
          Export
        </Button> */}
    </div>
  )
}
