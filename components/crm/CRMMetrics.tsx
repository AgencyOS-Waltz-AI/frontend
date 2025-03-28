'use client'

import React, { useEffect, useState } from 'react'
import { InfoIcon } from 'lucide-react'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { useCRM } from '@/context/crm-context/CRMContext'
import moment from 'moment'
import TooltipC from './Tooltip'

interface MetricCardProps {
  title: string
  value: string | number
  dateRange: string
  percentage?: string
  isPositive?: boolean
  bgColor: string
  tooltipText?: string
}

const MetricCard = ({
  title,
  value,
  dateRange,
  percentage,
  isPositive = true,
  bgColor,
  tooltipText
}: MetricCardProps) => (
  <div className={`rounded-lg p-4 ${bgColor} flex flex-col justify-between`}>
    <div>
      <div className='flex items-center justify-between'>
        <h3 className='text-sm font-semibold text-black'>{title}</h3>
        {tooltipText && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <InfoIcon className='h-4 w-4 text-[#646363]' />
              </TooltipTrigger>
              <TooltipContent>
                <p>{tooltipText}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
      <p className='mt-1 text-sm text-gray-500'>{dateRange}</p>
    </div>
    <div className='mt-2 flex items-baseline justify-between'>
      <p className='text-2xl font-semibold'>{value}</p>
      {percentage && (
        <span
          className={`ml-2 text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}
        >
          {isPositive ? '+' : ''}
          {percentage}
        </span>
      )}
    </div>
  </div>
)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function CRMMetrics({ stats }: any) {
  const { crmState } = useCRM()

  const [formattedDateRange, setFormattedDateRange] = useState<string>('')

  useEffect(() => {
    if (crmState?.datePicker.dateRange[0]) {
      const startDate = moment(
        crmState?.datePicker?.dateRange[0]?.startDate
      ).format('DD MMM HH:mm')
      const endDate = moment(
        crmState?.datePicker?.dateRange[0]?.endDate
      ).format('DD MMM HH:mm')
      setFormattedDateRange(`${startDate} - ${endDate}`)
    }
  }, [crmState?.datePicker.dateRange])

  const conversionRate = stats?.convertedLeads || 1
  const completedNotConvertedRate = stats?.completedNotConvertedLeads || 1
  return (
    <div className='grid grid-cols-1 gap-4 border-b pb-4 md:grid-cols-2 lg:grid-cols-4'>
      <MetricCard
        title='Total Leads'
        value={stats.totalLeads}
        dateRange={formattedDateRange}
        percentage={`${conversionRate}`}
        isPositive={true}
        bgColor='bg-[#EAF0FF]'
        tooltipText='Incoming Leads'
      />

      <MetricCard
        title='Conversions'
        value={`${conversionRate}`}
        dateRange={formattedDateRange}
        bgColor='bg-[#EEF7E8]'
        tooltipText='Completed Leads'
      />

      <MetricCard
        title='Completed, No Conversions'
        value={`${completedNotConvertedRate}`}
        dateRange={formattedDateRange}
        percentage={`${completedNotConvertedRate}`}
        isPositive={false}
        bgColor='bg-[#F5EEFF]'
        tooltipText='Completed Purchase'
      />

      <div className='rounded-lg bg-[#FEF3E6] p-4'>
        <h3 className='text-sm font-semibold text-black'>Opportunities</h3>
        <div className='mt-2'>
          <p className='text-sm text-gray-600'>
            <span className='font-medium'>email@waltz.ai</span> recently
            purchased Plan A - offer him a discount on Plan B for expanded
            features.
          </p>
          <TooltipC tooltipText='Coming soon'>
            <button className='mt-2 text-sm font-medium text-blue-600 hover:text-blue-700'>
              Explore
            </button>
          </TooltipC>
        </div>
      </div>
    </div>
  )
}
