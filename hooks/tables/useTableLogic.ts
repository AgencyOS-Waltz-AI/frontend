import { useState, useMemo, useEffect } from 'react'
import { SortingState } from '@tanstack/react-table'
import { BaseRecord } from '@refinedev/core'

export default function useTableLogic<T extends BaseRecord>(filteredData: T[], pageSizeDefault = 10) {
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(pageSizeDefault)
  const [sorting, setSorting] = useState<SortingState>([])

  // Sorting Logic
  const sortedUsers = useMemo(() => {
    return [...filteredData].sort((a, b) => {
      for (const sort of sorting) {
        const columnId = sort.id
        const isAsc = sort.desc ? -1 : 1

        if (!(columnId in a) || !(columnId in b)) continue

        const valueA = a[columnId as keyof T] as string | number
        const valueB = b[columnId as keyof T] as string | number

        if (typeof valueA === 'string' && typeof valueB === 'string') {
          return valueA.localeCompare(valueB) * isAsc
        }
        if (typeof valueA === 'number' && typeof valueB === 'number') {
          return (valueA - valueB) * isAsc
        }
      }
      return 0
    })
  }, [filteredData, sorting])

  const totalPages = Math.ceil(filteredData.length / pageSize)

  useEffect(() => {
    if (filteredData.length === 0) {
      setCurrentPage(1);
    } else {
      setCurrentPage(prevPage => (prevPage > totalPages ? totalPages : prevPage));
    }
  }, [filteredData.length, totalPages])

  const paginatedUsers = useMemo(() => {
    return filteredData.length > 0
      ? sortedUsers.slice((currentPage - 1) * pageSize, currentPage * pageSize)
      : [];
  }, [sortedUsers, currentPage, pageSize]);
  

  return {
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    sorting,
    setSorting,
    totalPages,
    paginatedUsers
  }
}
