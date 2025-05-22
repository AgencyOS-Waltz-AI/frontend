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
    <div className='flex border-b border-b-gray-200 last:border-none'>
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
    <div className="border rounded-lg overflow-hidden">
      <div className="p-4 bg-white flex items-center justify-between cursor-pointer" onClick={() => setIsCollapsed(v => !v)}>
        <h3 className="text-lg font-medium">Invoices</h3>
        {isCollapsed ? <ChevronDown className="h-5 w-5" /> : <ChevronUp className="h-5 w-5" />}
      </div>
      {!isCollapsed && (
        <div className='p-4 border-t'>
          <div className='relative rounded-lg border border-gray-200'>
            {userInvoices.isFetchingNewPage && (
              <div className='absolute bottom-0 left-0 right-0 top-0 z-10 flex items-center justify-center rounded-lg bg-gray-400 bg-opacity-50'>
                <Loader />
              </div>
            )}
            <div className='flex border-b border-b-gray-200 bg-neutral-100'>
              <div className='flex w-[calc(100%-100px)]'>
                <div className='w-1/4 px-4 py-3 text-sm font-medium text-neutral-700'>
                  Invoice Number
                </div>
                <div className='w-1/4 px-4 py-3 text-sm font-medium text-neutral-700'>
                  Date
                </div>
                <div className='w-1/4 px-4 py-3 text-sm font-medium text-neutral-700'>
                  Product Name
                </div>
                <div className='w-1/4 px-4 py-3 text-sm font-medium text-neutral-700'>
                  Amount
                </div>
              </div>
              <div className='w-[100px] px-4 py-3 text-sm font-medium text-neutral-700'>
                PDF
              </div>
            </div>
            {userInvoices.data.length > 0
              ? userInvoices.data.map(invoice => (
                  <div
                    key={invoice.invoiceNumber}
                    className='flex border-b border-b-gray-200 last:border-none'
                  >
                    <div className='flex w-[calc(100%-100px)]'>
                      <div className='w-1/4 px-4 py-3 text-base'>
                        {invoice.invoiceNumber}
                      </div>
                      <div className='w-1/4 px-4 py-3 text-base'>
                        {invoice.date}
                      </div>
                      <div className='w-1/4 px-4 py-3 text-base'>
                        {invoice.productName}
                      </div>
                      <div className='w-1/4 px-4 py-3 text-base'>
                        ${invoice.amount}
                      </div>
                    </div>
                    <div className='w-[100px] px-4 py-3'>
                      <a
                        href={invoice.pdfUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                      >
                        <FileText className='h-6 w-6 text-neutral-600' />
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
                  onClick={() => handlePageChange(Math.max(userInvoices.pagination.currentPage - 1, 1))}
                  disabled={userInvoices.pagination.currentPage === 1}
                >
                  <ChevronLeft className='h-4 w-4' />
                </Button>

                {/* Page numbers */}
                {Array.from({ length: userInvoices.pagination.totalPages }, (_, index) => index + 1)
                  .filter(
                    page =>
                      page === 1 ||
                      page === userInvoices.pagination.totalPages ||
                      (page >= userInvoices.pagination.currentPage - 1 && page <= userInvoices.pagination.currentPage + 1)
                  )
                  .map((page, index, array) => (
                    <React.Fragment key={page}>
                      {/* Show "..." before the last page if there's a gap */}
                      {index > 0 && page - array[index - 1] > 1 && <span>...</span>}

                      <Button
                        key={page}
                        className={`border px-2 py-1 ${
                          page === userInvoices.pagination.currentPage
                            ? 'bg-blue-100 text-gray-600'
                            : 'border border-gray-200 bg-white text-gray-600'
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
                    userInvoices.pagination.currentPage === userInvoices.pagination.totalPages
                      ? 'cursor-not-allowed opacity-50'
                      : 'hover:bg-transparent'
                  }`}
                  onClick={() => handlePageChange(Math.min(userInvoices.pagination.currentPage + 1, userInvoices.pagination.totalPages))}
                  disabled={userInvoices.pagination.currentPage === userInvoices.pagination.totalPages}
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
