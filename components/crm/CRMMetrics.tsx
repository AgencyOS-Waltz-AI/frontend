'use client'

import React, { useEffect, useState } from 'react'
import { useCRM } from '@/context/crm-context/CRMContext'
import moment from 'moment'
import CustomTooltip from '@/components/crm/CustomTooltip'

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
        <h3 className='text-sm font-semibold text-[#1D2126]'>{title}</h3>
        {tooltipText && <CustomTooltip tooltipText={tooltipText} />}
      </div>
      <p className='mt-1 text-sm text-[#5C6167]'>{dateRange}</p>
    </div>
    <div className='mt-2 flex items-baseline justify-between'>
      <p className='text-2xl font-semibold text-[#1D2126]'>{value}</p>
      {percentage && (
        <span
          className={`ml-2 text-sm font-semibold ${isPositive ? 'text-[#278B38]' : 'text-[#EB0004]'}`}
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
        title='Contacts'
        value={stats.totalLeads}
        dateRange={formattedDateRange}
        percentage={`${conversionRate}`}
        isPositive={true}
        bgColor='bg-[#E5F1FF]'
        tooltipText='Total number of contacts added during the selected period.'
      />
      <MetricCard
        title='Leads'
        value={`${completedNotConvertedRate}`}
        dateRange={formattedDateRange}
        percentage={`${completedNotConvertedRate}`}
        isPositive={false}
        bgColor='bg-[#ECE9FB]'
        tooltipText='Percentage of contacts marked as leads.'
      />
      <MetricCard
        title='Customers'
        value={`${conversionRate}`}
        dateRange={formattedDateRange}
        bgColor='bg-[#EBF9ED]'
        tooltipText='Percentage of leads converted into customers.'
      />

      <div className='rounded-lg bg-[#FEF3E6] p-4'>
        <h3 className='text-sm font-semibold text-[#1D2126]'>
          Coming soon: Smart Recommendations
        </h3>
        <div className='mt-2'>
          <p className='text-sm text-[#5C6167]'>
            This feature isn’t live yet, but it’ll be available shortly to help
            you take quicker actions and optimize your workflow. Stay tuned!
          </p>
        </div>
      </div>
    </div>
  )
}
