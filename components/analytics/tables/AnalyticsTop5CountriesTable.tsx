import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import React from 'react'
interface AnalyticsTop5CountriesProps {
  isFetchingTopCountries?: boolean

}

const AnalyticsTop5CountriesTable = ({isFetchingTopCountries}: AnalyticsTop5CountriesProps) => {
  const { analyticsState } = useAnalytics()
  const { data } = analyticsState.analytics.top5ReginalMapCountryData
  return (
    <div className='mx-auto w-full mb-10'>
      <h3 className='mb-4 text-lg font-semibold'>Top 5 countries</h3>
      <div className='rounded-lg border border-gray-200 bg-white shadow'>
        <Table className='border-none border-transparent'>
          <TableHeader className='bg-[#F6F6F6]'>
            <TableRow>
              <TableHead className='text-[#646363]'>Country</TableHead>
              <TableHead className='text-[#646363]'>No. of sessions</TableHead>
              <TableHead className='text-[#646363]'>
                Traffic percentage
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isFetchingTopCountries
              ? Array.from({ length: 5 }).map((_, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Skeleton className='h-4 w-full' />
                    </TableCell>
                    <TableCell>
                      <Skeleton className='h-4 w-full' />
                    </TableCell>
                    <TableCell>
                      <Skeleton className='h-4 w-full' />
                    </TableCell>
                  </TableRow>
                ))
              : data.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <span>{item.country.toUpperCase()}</span>
                    </TableCell>
                    <TableCell>{item.nb_of_sessions}</TableCell>
                    <TableCell>{item.traffic_percentage}%</TableCell>
                  </TableRow>
                ))}
          </TableBody>
        </Table>

        {!isFetchingTopCountries && data.length <= 0 && (
          <h1 className='text-center'>No data found</h1>
        )}
      </div>
    </div>
  )
}

export default AnalyticsTop5CountriesTable
