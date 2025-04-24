// import { ExternalLink } from 'lucide-react'
// import Button from '@/components/ui/Button'
// import { SlidersHorizontal } from 'lucide-react'
import { type LandingPage } from '@prisma/client'
// import { Separator } from '../ui/separator'
import AnalyticsFIlters from './AnalyticsFIlters'
import AnalyticsDateFilter from './AnalyticsDateFilter'
import { analyticsType } from '@/context/analytics-context/types'
import AnalyticsFilterButton from './AnalyticsFilterButton'
import AnalyticsFilterModal, {
  IDialogFilterState
} from './AnalyticsFilterModal'
import { useState } from 'react'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import Button from '../ui/Button'
import { Upload } from 'lucide-react'
import SelectedFilters from './SelectedFilters'
import Title from '@/components/ui/Title'

interface IAnalyticsHeader {
  hideFilters?: boolean
  analyticsType?: analyticsType
  heading: string
  landingPages: (LandingPage & { subAccountId: string })[]
  selectedLandingPageId: string
  handleSelectedlandingPageIdChange: (selectedLandingPageId: string) => void
  isFetching: boolean
  showDateFilter?: boolean
  fetchMoreLandings: () => Promise<void>
  isClickStreamFilter?: boolean
  isExport?: boolean | false
  showSubPageDropdown?: boolean
  isFetchingLandingPages?: boolean
  totalLandings?: number
}

export default function AnalyticsHeader({
  analyticsType,
  hideFilters = false,
  heading,
  landingPages,
  selectedLandingPageId,
  handleSelectedlandingPageIdChange,
  isFetching,
  showDateFilter = false,
  isClickStreamFilter = false,
  isExport = false,
  showSubPageDropdown,
  fetchMoreLandings,
  isFetchingLandingPages,
  totalLandings
}: IAnalyticsHeader) {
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
        {isExport !== undefined && isExport && (
          <Button className='flex items-center gap-2 rounded-full bg-[#4F46E5] px-4 text-white hover:bg-[#4338CA]'>
            <Upload className='h-5 w-5' />
            Export
          </Button>
        )}
      </div>

      <div
        className='item-center mt-4 flex gap-4'
        style={{ alignItems: 'center' }}
      >
        <AnalyticsFIlters
          analyticsType={analyticsType}
          hideFilters={hideFilters}
          handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
          isFetching={isFetching}
          landingPages={landingPages}
          fetchMoreLandings={fetchMoreLandings}
          selectedLandingPageId={selectedLandingPageId}
          showSubPageDropdown={showSubPageDropdown}
          isFetchingLandingPages={isFetchingLandingPages}
          totalLandings={totalLandings}
        />

        {showDateFilter && (
          <>
            {analyticsType !== 'clickStream' && (
              <AnalyticsDateFilter
                value='last 7 days'
                onValueChange={value => {
                  // console.log(value)
                }}
                disabled={false}
              />
            )}
            <AnalyticsFilterButton
              onClick={handleFilterClick}
              analyticsType={analyticsType}
            />
            {analyticsType && <SelectedFilters analyticsType={analyticsType} />}
          </>
        )}

        <AnalyticsFilterModal
          isOpen={isFilterModalOpen}
          onClose={handleCloseModal}
          onApply={handleApplyFilters}
          onClear={handleClearFilters}
          isClickStreamFilter={isClickStreamFilter}
        />
      </div>
    </div>
  )
}
