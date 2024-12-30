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

const AnalyticsTop5CountriesTable = () => {
  const { analyticsState } = useAnalytics()
  const { data, isFetching } =
    analyticsState.analytics.top5ReginalMapCountryData
  return (
    <div className='mx-auto mt-8 w-full'>
      <h3 className='mb-4 text-lg font-semibold'>Top 5 countries</h3>
      <div className='rounded-lg border border-gray-200 bg-white shadow'>
        <Table className='border-none border-transparent'>
          <TableHeader className='bg-[#F6F6F6]'>
            <TableRow>
              <TableHead className='text-[#646363]'>Country</TableHead>
              <TableHead className='text-[#646363]'>No. of users</TableHead>
              <TableHead className='text-[#646363]'>
                Traffic percentage
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isFetching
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
                    <TableCell>{item.nb_of_users}</TableCell>
                    <TableCell>{item.traffic_percentage}%</TableCell>
                  </TableRow>
                ))}
          </TableBody>
        </Table>

        {!isFetching && data.length <= 0 && (
          <h1 className='text-center'>No data found</h1>
        )}
      </div>
    </div>
  )
}

export default AnalyticsTop5CountriesTable
