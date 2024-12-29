// import { ExternalLink } from 'lucide-react'
// import Button from '@/components/ui/Button'
// import { SlidersHorizontal } from 'lucide-react'
import { type LandingPage } from '@prisma/client'
import { Separator } from '../ui/separator'
import AnalyticsFIlters from './AnalyticsFIlters'
import AnalyticsDateFilter from './AnalyticsDateFilter'
import { analyticsType } from '@/context/analytics-context/types'
import AnalyticsFilterButton from './AnalyticsFilterButton'
import AnalyticsFilterModal, {
  IDialogFilterState
} from './AnalyticsFilterModal'
import { useState } from 'react'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
<<<<<<< HEAD
import Button from '../ui/Button'
import { Upload } from 'lucide-react'
import SelectedFilters from './SelectedFilters'
=======
>>>>>>> 3ef35d6f89ce1c6cd8e8de29ab5fde1cfc658ba8

interface IAnalyticsHeader {
  hideFilters?: boolean
  analyticsType?: analyticsType
  heading: string
  landingPages: (LandingPage & { subAccountId: string })[]
  selectedLandingPageId: string
  handleSelectedlandingPageIdChange: (selectedLandingPageId: string) => void
  isFetching: boolean
  showDateFilter?: boolean
<<<<<<< HEAD
  isClickStreamFilter?: boolean
  isExport?: boolean | false
=======
>>>>>>> 3ef35d6f89ce1c6cd8e8de29ab5fde1cfc658ba8
}

export default function AnalyticsHeader({
  analyticsType,
  hideFilters = false,
  heading,
  landingPages,
  selectedLandingPageId,
  handleSelectedlandingPageIdChange,
  isFetching,
<<<<<<< HEAD
  showDateFilter = false,
  isClickStreamFilter = false,
  isExport = false
=======
  showDateFilter = false
>>>>>>> 3ef35d6f89ce1c6cd8e8de29ab5fde1cfc658ba8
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
    <div className='px-8 py-4'>
      <div className='flex items-center justify-between'>
        <h1 className='py-4 text-[32px] font-semibold leading-[40px]'>
          {heading}
        </h1>
<<<<<<< HEAD
        {isExport !== undefined && isExport && (
          <Button className='flex items-center gap-2 rounded-full bg-[#4F46E5] px-4 text-white hover:bg-[#4338CA]'>
            <Upload className='h-5 w-5' />
            Export
          </Button>
        )}
      </div>
      <Separator />

      <div className='item-center flex gap-4' style={{ alignItems: 'center' }}>
=======
      </div>
      <Separator />

      <div className='item-center flex gap-4'>
>>>>>>> 3ef35d6f89ce1c6cd8e8de29ab5fde1cfc658ba8
        <AnalyticsFIlters
          analyticsType={analyticsType}
          hideFilters={hideFilters}
          handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
          isFetching={isFetching}
          landingPages={landingPages}
          selectedLandingPageId={selectedLandingPageId}
        />

        {showDateFilter && (
          <>
<<<<<<< HEAD
            {analyticsType !== 'clickStream' && (
              <AnalyticsDateFilter
                value='last 7 days'
                onValueChange={value => {
                  console.log(value)
                }}
                disabled={isFetching}
              />
            )}
            <AnalyticsFilterButton
              onClick={handleFilterClick}
              disabled={isFetching}
              analyticsType={analyticsType}
            />
            {analyticsType && <SelectedFilters analyticsType={analyticsType} />}
=======
            <AnalyticsDateFilter
              value='last 7 days'
              onValueChange={value => {
                console.log(value)
              }}
              disabled={isFetching}
            />
            <AnalyticsFilterButton
              onClick={handleFilterClick}
              disabled={isFetching}
            />
>>>>>>> 3ef35d6f89ce1c6cd8e8de29ab5fde1cfc658ba8
          </>
        )}

        <AnalyticsFilterModal
          isOpen={isFilterModalOpen}
          onClose={handleCloseModal}
          onApply={handleApplyFilters}
          onClear={handleClearFilters}
<<<<<<< HEAD
          isClickStreamFilter={isClickStreamFilter}
=======
>>>>>>> 3ef35d6f89ce1c6cd8e8de29ab5fde1cfc658ba8
        />
      </div>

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
