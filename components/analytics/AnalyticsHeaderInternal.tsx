import { type LandingPage } from '@prisma/client'
import AnalyticsFIlters from './AnalyticsFIlters'
import { analyticsType } from '@/context/analytics-context/types'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { memo, useState } from 'react'
import AnalyticsFilterModal, {
  IDialogFilterState
} from './AnalyticsFilterModal'
import AnalyticsFilterButton from './AnalyticsFilterButton'
import SelectedFilters from './SelectedFilters'
import Button from '../ui/Button'
import { Upload } from 'lucide-react'
import Title from '@/components/ui/Title'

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
  isPredictiveModellingFilter?: boolean
  isDropOffAnalysisFilter?: boolean
  showSubPageDropdown?: boolean
  onExportCsv?: () => void
  showExportButton?: boolean
  fetchMoreLandings: () => Promise<void>
  isFetchingLandingPages?: boolean
  totalLandings?: number
  locationData?: {
    loading: boolean
    states: ILocation[]
    cities: ILocation[]
    countries: ILocation[]
  }
}

interface ILocation {
  name: string
  code: string
}

const AnalyticsHeaderInternal = ({
  analyticsType,
  hideFilters = false,
  heading,
  landingPages,
  selectedLandingPageId,
  handleSelectedlandingPageIdChange,
  isFetching,
  isUserBehaviourFilter,
  isPredictiveModellingFilter,
  showFilterButton,
  isSpeedPerformanceFilter,
  isDropOffAnalysisFilter,
  showSubPageDropdown,
  onExportCsv,
  showExportButton,
  locationData,
  fetchMoreLandings,
  isFetchingLandingPages,
  totalLandings
}: IAnalyticsHeaderInternal) => {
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
      <div className='flex items-center justify-between border-b pb-5'>
        <div>
          <Title tag='h2' text={heading} className='text-2xl leading-[56px]' />
          {heading === 'Analytics' && (
            <p className='mt-1 text-sm text-ui-plainGrey'>
              Track performance and uncover key insights easily.
            </p>
          )}
        </div>
        <div>
          {showExportButton && (
            <Button
              variant='cta'
              size='cta'
              className='flex items-center gap-2 border border-input bg-blue-500 text-white hover:bg-gray-100 hover:text-gray-500'
              onClick={onExportCsv}
              disabled={isFetching}
            >
              <Upload className='h-5 w-5' />
              Export
            </Button>
          )}
        </div>
      </div>
      <div
        className='item-center mt-4 flex gap-4'
        style={{ alignItems: 'center' }}
      >
        <AnalyticsFIlters
          heading={heading}
          fetchMoreLandings={fetchMoreLandings}
          analyticsType={analyticsType}
          hideFilters={hideFilters}
          handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
          isFetching={isFetching}
          landingPages={landingPages}
          selectedLandingPageId={selectedLandingPageId}
          showSubPageDropdown={showSubPageDropdown}
          isFetchingLandingPages={isFetchingLandingPages}
          totalLandings={totalLandings}
        />
        {showFilterButton && (
          <>
            <AnalyticsFilterButton
              onClick={handleFilterClick}
              // disabled={isFetching}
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
        isPredictiveModellingFilter={isPredictiveModellingFilter}
        isSpeedPerformanceFilter={isSpeedPerformanceFilter}
        analyticsType={analyticsType}
        isDropOffAnalysisFilter={isDropOffAnalysisFilter}
        locationData={locationData}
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

export default memo(AnalyticsHeaderInternal)
