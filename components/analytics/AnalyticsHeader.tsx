// import { ExternalLink } from 'lucide-react'
// import Button from '@/components/ui/Button'
// import { SlidersHorizontal } from 'lucide-react'
import { type LandingPage } from '@prisma/client'
import { Separator } from '../ui/separator'
import AnalyticsFIlters from './AnalyticsFIlters'
import { analyticsType } from '@/context/analytics-context/types'

interface IAnalyticsHeader {
  hideFilters?: boolean
  analyticsType?: analyticsType
  heading: string
  landingPages: (LandingPage & { subAccountId: string })[]
  selectedLandingPageId: string
  handleSelectedlandingPageIdChange: (selectedLandingPageId: string) => void
  isFetching: boolean
}

export default function AnalyticsHeader({
  analyticsType,
  hideFilters = false,
  heading,
  landingPages,
  selectedLandingPageId,
  handleSelectedlandingPageIdChange,
  isFetching
}: IAnalyticsHeader) {
  return (
    <div className='px-8 py-4'>
      <div className='flex items-center justify-between'>
        <h1 className='py-4 text-[32px] font-semibold leading-[40px]'>
          {heading}
        </h1>

        <AnalyticsFIlters
          analyticsType={analyticsType}
          hideFilters={hideFilters}
          handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
          isFetching={isFetching}
          landingPages={landingPages}
          selectedLandingPageId={selectedLandingPageId}
        />
      </div>
      <Separator />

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
