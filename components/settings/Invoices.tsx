import React, { useState } from 'react'
import { FileText, ChevronUp, ChevronDown } from 'lucide-react'
import FormWrapper from './FormWrapper'
import { useSettings } from '@/context/settings-context/SettingsContext'
import Loader from '../ui/loader'
import { useSettingsActions } from '@/context/settings-context/actions'
import Button from '../ui/Button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '../ui/select'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const Invoices: React.FC = () => {
  const { settingsState } = useSettings()
  const { user, userInvoices } = settingsState
  const { fetchInvoicesNewPage } = useSettingsActions()
  const [isCollapsed, setIsCollapsed] = useState(false)

  const handlePageChange = async (page: number) => {
    if (userInvoices.isFetchingNewPage) return
    await fetchInvoicesNewPage(
      user.data.userId,
      page,
      userInvoices.pagination.itemsPerPage
    )
  }

  const handleItemsPerPageChange = async (newLimit: number) => {
    await fetchInvoicesNewPage(user.data.userId, 1, newLimit)
  }

  const renderEmptyTable = () => (
    <div className='flex border-b border-b-gray-40 last:border-none'>
      <div className='flex w-[calc(100%-100px)]'>
        <div className='w-1/4 px-4 py-3 text-base'>-</div>
        <div className='w-1/4 px-4 py-3 text-base'>-</div>
        <div className='w-1/4 px-4 py-3 text-base'>-</div>
        <div className='w-1/4 px-4 py-3 text-base'>-</div>
      </div>
      <div className='w-[100px] px-4 py-3'>
        <div className='text-base'>-</div>
      </div>
    </div>
  )

  return (
    <div className='overflow-hidden rounded-lg border border-gray-40'>
      <div
        className='flex cursor-pointer items-center justify-between bg-white p-4'
        onClick={() => setIsCollapsed(v => !v)}
      >
        <h3 className='text-base font-medium text-gray-900'>Invoices</h3>
        {isCollapsed ? (
          <ChevronDown className='h-5 w-5' />
        ) : (
          <ChevronUp className='h-5 w-5' />
        )}
      </div>
      {!isCollapsed && (
        <div className='border-t border-gray-40 p-4'>
          <div className='relative overflow-x-auto rounded-lg border border-gray-40'>
            {userInvoices.isFetchingNewPage && (
              <div className='absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-gray-400 bg-opacity-50'>
                <Loader />
              </div>
            )}

            {/* Header */}
            <div className='hidden rounded-t-lg border-b border-b-gray-40 bg-gray-10 sm:flex'>
              <div className='flex w-[calc(100%-100px)]'>
                <div className='w-1/4 whitespace-nowrap px-4 py-3 text-xs font-medium uppercase text-gray-300'>
                  Invoice Number
                </div>
                <div className='w-1/4 whitespace-nowrap px-4 py-3 text-xs font-medium uppercase text-gray-300'>
                  Date
                </div>
                <div className='w-1/4 whitespace-nowrap px-4 py-3 text-xs font-medium uppercase text-gray-300'>
                  Product Name
                </div>
                <div className='w-1/4 whitespace-nowrap px-4 py-3 text-xs font-medium uppercase text-gray-300'>
                  Amount
                </div>
              </div>
              <div className='w-[100px] whitespace-nowrap px-4 py-3 text-xs font-medium uppercase text-gray-300'>
                PDF
              </div>
            </div>

            {/* Rows */}
            {userInvoices.data.length > 0
              ? userInvoices.data.map(invoice => (
                  <div
                    key={invoice.invoiceNumber}
                    className='flex flex-col border-b border-b-gray-200 last:border-none sm:flex-row'
                  >
                    <div className='flex w-full flex-col sm:w-[calc(100%-100px)] sm:flex-row'>
                      {/* Mobile Label + Value */}
                      <div className='w-full px-4 py-3 text-sm text-neutral-900 sm:w-1/4'>
                        <span className='block text-xs font-medium uppercase text-gray-400 sm:hidden'>
                          Invoice Number
                        </span>
                        {invoice.invoiceNumber}
                      </div>
                      <div className='w-full px-4 py-3 text-sm text-neutral-900 sm:w-1/4'>
                        <span className='block text-xs font-medium uppercase text-gray-400 sm:hidden'>
                          Date
                        </span>
                        {invoice.date}
                      </div>
                      <div className='w-full px-4 py-3 text-sm text-neutral-900 sm:w-1/4'>
                        <span className='block text-xs font-medium uppercase text-gray-400 sm:hidden'>
                          Product Name
                        </span>
                        {invoice.productName}
                      </div>
                      <div className='w-full px-4 py-3 text-sm text-neutral-900 sm:w-1/4'>
                        <span className='block text-xs font-medium uppercase text-gray-400 sm:hidden'>
                          Amount
                        </span>
                        ${invoice.amount}
                      </div>
                    </div>
                    <div className='flex w-full items-center px-4 py-3 sm:w-[100px]'>
                      <span className='mr-2 block text-xs font-medium uppercase text-gray-400 sm:hidden'>
                        PDF
                      </span>
                      <a
                        href={invoice.pdfUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                      >
                        <FileText className='h-5 w-5 text-neutral-900' />
                      </a>
                    </div>
                  </div>
                ))
              : renderEmptyTable()}
          </div>

          {userInvoices.data.length > 0 && (
            <div className='my-2 flex items-center justify-between px-4 text-xs'>
              <span className='flex items-center space-x-2 text-sm text-gray-600'>
                <div> Items per page:</div>
                <div>
                  <Select
                    defaultValue={userInvoices.pagination.itemsPerPage?.toString()}
                    onValueChange={value => {
                      handleItemsPerPageChange(parseInt(value))
                    }}
                  >
                    <SelectTrigger className='w-[70px] border-none outline-none focus:outline-none focus:ring-0 focus:ring-offset-0'>
                      <SelectValue placeholder='Page size' />
                    </SelectTrigger>
                    <SelectContent>
                      {[5, 10, 15, 20, 25, 50, 100].map(value => (
                        <SelectItem key={value} value={value.toString()}>
                          {value}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </span>
              <div className='flex gap-2'>
                {/* Prev Button */}
                <Button
                  className={`border-0 bg-transparent px-2 py-1 ${
                    userInvoices.pagination.currentPage === 1
                      ? 'cursor-not-allowed opacity-50'
                      : 'hover:bg-transparent'
                  }`}
                  onClick={() =>
                    handlePageChange(
                      Math.max(userInvoices.pagination.currentPage - 1, 1)
                    )
                  }
                  disabled={userInvoices.pagination.currentPage === 1}
                >
                  <ChevronLeft className='h-4 w-4' />
                </Button>

                {/* Page numbers */}
                {Array.from(
                  { length: userInvoices.pagination.totalPages },
                  (_, index) => index + 1
                )
                  .filter(
                    page =>
                      page === 1 ||
                      page === userInvoices.pagination.totalPages ||
                      (page >= userInvoices.pagination.currentPage - 1 &&
                        page <= userInvoices.pagination.currentPage + 1)
                  )
                  .map((page, index, array) => (
                    <React.Fragment key={page}>
                      {/* Show "..." before the last page if there's a gap */}
                      {index > 0 && page - array[index - 1] > 1 && (
                        <span>...</span>
                      )}

                      <Button
                        key={page}
                        className={`h-[30px] w-[30px] rounded-full px-2 py-1 ${
                          page === userInvoices.pagination.currentPage
                            ? 'Hover:bg-orange-500 bg-orange-500 text-gray-0'
                            : 'bg-white text-gray-600'
                        }`}
                        onClick={() => handlePageChange(page)}
                      >
                        {page}
                      </Button>
                    </React.Fragment>
                  ))}

                {/* Next Button */}
                <Button
                  className={`border-0 bg-transparent px-2 py-1 ${
                    userInvoices.pagination.currentPage ===
                    userInvoices.pagination.totalPages
                      ? 'cursor-not-allowed opacity-50'
                      : 'hover:bg-transparent'
                  }`}
                  onClick={() =>
                    handlePageChange(
                      Math.min(
                        userInvoices.pagination.currentPage + 1,
                        userInvoices.pagination.totalPages
                      )
                    )
                  }
                  disabled={
                    userInvoices.pagination.currentPage ===
                    userInvoices.pagination.totalPages
                  }
                >
                  <ChevronRight className='h-4 w-4' />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Invoices
