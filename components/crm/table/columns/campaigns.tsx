'use client'

import React, { useEffect, useState } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { ColumnDef, Row } from '@tanstack/react-table'
// import { CampaignData, campaigns } from '../data'
import Image from 'next/image'
import DataTable from '../table'
import moment from 'moment'
import { Copy, PenLine, Trash2 } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useRouter } from 'next/navigation'
import { useEmailCampaigns } from '@/hooks/business-logic-hooks/useEmailCampaign'
import { EmailCampaignData } from '@/utils/interfaces'
import ModalDeleteCampaign from '../../modals/ModalDeleteCampaign'
import { useCRM } from '@/context/crm-context/CRMContext'
import ModalRename from '../../modals/ModalRename'
import { toast } from '@/hooks/use-toast'
import {
  Popover,
  PopoverTrigger,
  PopoverContent
} from '@/components/ui/popover'
// import { MainLoader } from '@/components/ui/loading_'

export default function CampaignsPage() {
  const navigate = useRouter()
  const { crmState, crmDispatch } = useCRM()
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [id, setId] = useState<string | number | undefined>(undefined)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [visibleCount, setVisibleCount] = useState<any>(5)
  const [renameField, setRenameField] = useState<EmailCampaignData>()
  const [selectedCampaigns, setSelectedCampaigns] = useState<
    EmailCampaignData[]
  >([])
  const {
    emailCampaigns,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalPages,
    setSortOrder,
    sortOrder,
    onDeleteCampaign,
    onRenameCampaign,
    isCampaignLoaded,
    totalResults
  } = useEmailCampaigns()

  const toggleSelect = (campaign: EmailCampaignData) => {
    setSelectedCampaigns(prev => {
      const exists = prev.some(
        selectedCampaign => selectedCampaign.id === campaign.id
      )
      return exists
        ? prev.filter(c => c.id !== campaign.id)
        : [...prev, campaign]
    })
  }

  const handleSelectAll = () => {
    if (selectedCampaigns.length === emailCampaigns.length) {
      setSelectedCampaigns([])
    } else {
      setSelectedCampaigns(emailCampaigns)
    }
  }

  useEffect(() => {
    crmDispatch({
      type: 'SET_PAGE_TYPE',
      payload: 'campaigns'
    })
  }, [])

  const isSelected = (id: number | string) =>
    selectedCampaigns.some(campaign => campaign?.id === id)

  const campaignColumns: ColumnDef<EmailCampaignData>[] = [
    {
      id: 'select',
      header: () => (
        <Checkbox
          className='border-none bg-[#DBDEE1] data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white'
          checked={
            emailCampaigns?.length > 0 &&
            selectedCampaigns?.length === emailCampaigns?.length
          }
          onCheckedChange={handleSelectAll}
        />
      ),
      cell: ({ row }: { row: Row<EmailCampaignData> }) => (
        <Checkbox
          className='border-none bg-[#DBDEE1] data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white'
          checked={row.original.id !== undefined && isSelected(row.original.id)}
          onCheckedChange={() => toggleSelect(row.original)}
        />
      ),
      enableSorting: false
    },
    {
      accessorKey: 'name',
      header: 'Campaign Details',
      enableSorting: true,
      cell: ({ row }: { row: Row<EmailCampaignData> }) => (
        <span className='font-semibold text-[#FE6434]'>
          {row.original.name}
        </span>
      )
    },
    {
      accessorKey: 'status',
      header: 'Status',
      enableSorting: true,
      cell: ({ row }: { row: Row<EmailCampaignData> }) => {
        const status = row.original.status.toLowerCase()
        const statusColors: Record<string, string> = {
          sent: 'bg-[#EBF9ED] text-[#165020]',
          sending: 'bg-[#FFFAE6] text-[#824D07]',
          scheduled: 'bg-[#ECE9FB] text-[#291D68]',
          in_progress: 'bg-[#9B56FE] text-white',
          draft: 'bg-[#DBDEE1] text-[#42474D]'
        }

        return (
          <span
            className={`rounded-xl px-3 py-1 text-xs font-semibold ${
              statusColors[status] || 'bg-gray-100 text-gray-700'
            }`}
          >
            {status === 'in_progress'
              ? 'Scheduled'
              : status?.charAt(0).toUpperCase() + status?.slice(1)}
          </span>
        )
      }
    },

    {
      accessorKey: 'startDate',
      header: 'Start Date',
      cell: ({ row }: { row: Row<EmailCampaignData> }) => (
        <span key={row.original.startDate} className='text-xs'>
          {moment(row.original.startDate).format('MMM D, YYYY hh:mm a')}
        </span>
      ),
      enableSorting: true
    },
    {
      accessorKey: 'event_logs',
      header: 'Delivered',
      enableSorting: true,
      cell: ({ row }: { row: Row<EmailCampaignData> }) => {
        /* eslint-disable @typescript-eslint/no-explicit-any */
        const deliveredCount = Array.isArray(row.original.event_logs)
          ? row.original.event_logs.filter(
              (log: any) => log.eventType === 'delivered'
            ).length
          : 0
        return (
          <span key={row.original?.event_logs} className='text-xs'>
            {deliveredCount || 'N/A'}
          </span>
        )
      }
    },
    {
      accessorKey: 'event_logs',
      header: 'Unique Opened',
      enableSorting: true,
      cell: ({ row }: { row: Row<EmailCampaignData> }) => {
        /* eslint-disable @typescript-eslint/no-explicit-any */
        const uniqueOpenCount = Array.isArray(row.original.event_logs)
          ? row.original.event_logs.filter(
              (log: any) => log.eventType === 'open'
            ).length
          : 0
        return (
          <span key={row.original?.event_logs} className='text-xs'>
            {uniqueOpenCount || 'N/A'}
          </span>
        )
      }
    },
    {
      accessorKey: 'actions',
      header: '',
      cell: ({ row }: { row: Row<EmailCampaignData> }) => (
        <div className='flex items-center justify-between space-x-2'>
          <div className='flex min-w-40 items-end justify-end'>
            {row.original.scheduled === false ? (
              <Button
                type='button'
                onClick={() =>
                  navigate.push(`/crm/email-campaigns/view/${row.original.id}`)
                }
                className='flex items-center space-x-2 rounded-[48px] border border-[#D3D6DA] bg-white px-4 py-2 text-[14px] text-sm font-medium text-[#5C6167] hover:bg-gray-50'
              >
                <Image
                  src='/images/chart-up.svg'
                  alt='Selected'
                  width={20}
                  height={20}
                  className=''
                />

                <div>Analytics</div>
              </Button>
            ) : (
              <Button
                type='button'
                onClick={() =>
                  navigate.push(
                    `/crm/email-campaigns/campaign-form/edit/${row.original.id}`
                  )
                }
                className='flex items-center space-x-2 rounded-[48px] border border-[#D3D6DA] bg-white px-4 py-2 text-[14px] text-sm font-medium text-[#5C6167] hover:bg-gray-50'
              >
                <PenLine size={18} />
                <div>Edit</div>
              </Button>
            )}
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <button className='flex min-h-7 min-w-7 cursor-pointer items-center justify-center rounded-full p-1 text-[#646363] hover:bg-gray-200'>
                <Image
                  src={'/images/dots-v.svg'}
                  alt='dots'
                  width={20}
                  height={20}
                />
              </button>
            </PopoverTrigger>
            <PopoverContent
              align='end'
              className='w-40 whitespace-nowrap rounded-md border bg-gray-100 p-0 py-2 text-xs shadow-lg 2xl:text-sm'
            >
              <div
                onClick={() => {
                  crmDispatch({
                    type: 'SET_IS_SHOWING_CAMPAIGN_RENAME_MODAL',
                    payload: true
                  })
                  crmDispatch({
                    type: 'SET_TEMP_RENAME',
                    payload: row?.original?.name || ''
                  })
                  setRenameField(row?.original)
                  setId(row?.original?.id)
                }}
                className='flex h-8 cursor-pointer items-center space-x-2 px-4 hover:bg-white 2xl:h-10'
              >
                <PenLine size={20} />
                <div>Rename</div>
              </div>
              <div
                onClick={() => handleCopyToClipboard(row?.original?.id)}
                className='flex h-8 cursor-pointer items-center space-x-2 px-4 hover:bg-white 2xl:h-10'
              >
                <Copy size={20} />
                <div>Copy</div>
              </div>
              <div
                onClick={() => {
                  crmDispatch({
                    type: 'SET_IS_SHOWING_CAMPAIGN_DELETE_MODAL',
                    payload: true
                  })
                  setId(row?.original?.id)
                }}
                className='flex h-8 cursor-pointer items-center space-x-2 px-4 hover:bg-white 2xl:h-10'
              >
                <Trash2 size={20} />
                <div>Delete</div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      ),
      enableSorting: false
    }
  ]

  const filteredData =
    searchTerm.length > 0
      ? emailCampaigns.filter(campaign =>
          campaign?.name?.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : emailCampaigns

  const handleCopyToClipboard = (id: string | number | undefined) => {
    if (!id) return

    const currentUrl = window.location.href
    const urlWithId = `${currentUrl}/view/${id}`

    navigator.clipboard
      .writeText(urlWithId)
      .then(() => {
        toast({
          description: 'Campaign link copied to clipboard',
          duration: 3000
        })
      })
      .catch(err => console.error('Failed to copy:', err))
  }

  return (
    <div className=''>
      {crmState.isShowingCampaignDeleteModal && (
        <ModalDeleteCampaign
          onClose={() => {
            crmDispatch({
              type: 'SET_IS_SHOWING_CAMPAIGN_DELETE_MODAL',
              payload: false
            })
          }}
          handleSubmit={() => {
            onDeleteCampaign(id)
          }}
        />
      )}
      {crmState.isShowingCampaignRenameModal && (
        <ModalRename
          title='Rename Campaign'
          label='Name'
          name={'campaign_name'}
          placeholder={'Enter campaign name'}
          onClose={() => {
            crmDispatch({
              type: 'SET_IS_SHOWING_CAMPAIGN_RENAME_MODAL',
              payload: false
            })
          }}
          handleSubmit={async (name: string) => {
            onRenameCampaign(id, {
              ...renameField,
              name
            })
          }}
        />
      )}
      {/* {isCampaignLoaded ? (
        <div className='flex min-h-screen items-center justify-center'>
          <MainLoader />
        </div>
      ) : ( */}
      <DataTable
        columns={campaignColumns}
        visibleColumns={campaignColumns}
        visibleCount={visibleCount}
        totalResults={totalResults}
        filteredData={filteredData ?? []}
        title='Campaigns'
        selectedData={selectedCampaigns}
        setSearchTerm={setSearchTerm}
        searchTerm={searchTerm}
        pagination={{
          currentPage,
          setCurrentPage,
          totalPages,
          pageSize,
          setPageSize,
          setIsPaginationClicked: () => {},
          isPaginationClicked: false,
          setVisibleCount: () => {},
          setPaginationLoading: () => {},
          visibleCount: 0
        }}
        sorting={sortOrder}
        setSorting={setSortOrder}
        loading={isCampaignLoaded}
        tableType='campaigns'
      />
      {/* )} */}
    </div>
  )
}
