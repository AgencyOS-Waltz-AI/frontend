import React from 'react'
import { FileText } from 'lucide-react'
import FormWrapper from './FormWrapper'
import Pagination from '../ui/pagination'
import { getUserInvoices } from '@/lib/services'
import { useSettings } from '@/context/settings-context/SettingsContext'
import PaginationDropdown from './PaginationDropdown'
import Loader from '../ui/loader'

const Invoices: React.FC = () => {
  const { settingsState, settingsDispatch } = useSettings()
  const { user, userInvoices } = settingsState

  const fetchInvoices = async (page: number, limit: number) => {
    settingsDispatch({ type: 'FETCH_USER_INVOICES_NEW_PAGE_START' })
    try {
      const userInvoicesResponse = await getUserInvoices(
        user.data.userId,
        page,
        limit
      )
      if (userInvoicesResponse.data) {
        settingsDispatch({
          type: 'FETCH_USER_INVOICES_SUCCESS',
          payload: {
            data: userInvoicesResponse.data.map(invoice => ({
              invoiceNumber: invoice.invoice_number,
              date: invoice.date,
              productName: invoice.product_name,
              amount: invoice.amount,
              pdfUrl: invoice.pdf_url
            })),
            pagination: {
              currentPage: userInvoicesResponse.pagination.current_page,
              itemsPerPage: userInvoicesResponse.pagination.items_per_page,
              totalPages: userInvoicesResponse.pagination.total_pages,
              hasMore: userInvoicesResponse.pagination.has_more
            }
          }
        })
      } else {
        settingsDispatch({
          type: 'FETCH_USER_INVOICES_ERROR',
          error: 'User invoices not found'
        })
      }
    } catch (error) {
      console.error('Error fetching invoices:', error)
      settingsDispatch({
        type: 'FETCH_USER_INVOICES_ERROR',
        error: `Error fetching invoices: ${error}`
      })
    }
  }

  const handlePageChange = async (page: number) => {
    if (userInvoices.isFetchingNewPage) return
    await fetchInvoices(page, userInvoices.pagination.itemsPerPage)
  }

  const handleItemsPerPageChange = async (newLimit: number) => {
    await fetchInvoices(1, newLimit)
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
    <FormWrapper title='Invoices'>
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
        <div className='mt-6 flex items-center justify-between'>
          <div className='flex items-center gap-2 text-sm'>
            <label className='text-neutral-700'>Items per page:</label>
            <PaginationDropdown
              value={userInvoices.pagination.itemsPerPage}
              options={[10, 20, 50, 100]}
              onChange={handleItemsPerPageChange}
              disabled={userInvoices.isFetchingNewPage}
            />
          </div>
          <Pagination
            currentPage={userInvoices.pagination.currentPage}
            totalPages={userInvoices.pagination.totalPages}
            onPageChange={handlePageChange}
            siblingCount={1}
            disabled={userInvoices.isFetchingNewPage}
          />
        </div>
      )}
    </FormWrapper>
  )
}

export default Invoices
