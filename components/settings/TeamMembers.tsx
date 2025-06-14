import React, { useState, useEffect, ChangeEvent } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  Loader2,
  PartyPopper
} from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import { getInviteTeamMembers } from '@/lib/invitations-service'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import ModalDeleteTeamMember from './modals/ModalDeleteTeamMember'
import ModalPromoteTeamMember from './modals/ModalPromoteAdmin'
import ModalAddTeamMember from './modals/ModalAddTeamMember'

// Define interfaces for type safety
interface TeamMember {
  id: string
  name: string
  email: string
  role: string
  roleType: string
  status: string
  credits: number
  creditsSpent: number
  createdDate: string | null
  createdAt: string | null
  invitedAt: string | null
  agencyId: string
}

interface ApiMember {
  id: string
  fullName: string
  email: string
  roleName: string
  status: string
  agencyId: string
}

interface ApiResponse {
  results: ApiMember[]
  total?: number
}

const TeamMemberTable: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(5)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [totalResults, setTotalResults] = useState<number>(0)
  const [showDeleteMemberModal, setShowDeleteMemberModal] =
    React.useState(false)
  const [selectedMemberEmail, setSelectedMemberEmail] = useState<string | null>(
    null
  )
  const [showPromoteMemberModal, setShowPromoteMemberModal] =
    React.useState(false)
  const [showAddMemberModal, setShowAddMemberModal] = React.useState(false)

  // Function to map API response to component expected format
  const mapApiResponseToTeamMembers = (
    apiResponse: ApiResponse
  ): TeamMember[] => {
    if (!apiResponse || !apiResponse.results) {
      return []
    }

    return apiResponse.results.map((member: ApiMember) => ({
      id: member.id,
      name: member.fullName,
      email: member.email,
      role: member.roleName,
      roleType: member.roleName,
      status: member.status.toLowerCase(),
      credits: 0,
      creditsSpent: 0,
      createdDate: null,
      createdAt: null,
      invitedAt: null,
      agencyId: member.agencyId
    }))
  }

  const roleOptions = [
    { value: 'SUBACCOUNT_USER', text: 'User' },
    { value: 'AGENCY_ADMIN', text: 'Admin' },
    { value: 'SUBACCOUNT_GUEST', text: 'Guest' },
    { value: 'AGENCY_OWNER', text: 'Owner' }
  ]

  const formatRoleName = (role: string): string => {
    const match = roleOptions.find(option => option.value === role)
    return match ? match.text : 'User'
  }

  const fetchTeamMembers = async (): Promise<void> => {
    try {
      const user = getUserData()
      if (!user) {
        throw new Error('User not found')
      }

      setLoading(true)
      setError(null)
      const data: ApiResponse = await getInviteTeamMembers(user.agencyId || '')

      // Map the API response to the expected format
      const mappedMembers = mapApiResponseToTeamMembers(data)
      setTeamMembers(mappedMembers)
      setTotalResults(data.total || mappedMembers.length)
    } catch (err) {
      console.error('Error fetching team members:', err)
      setError('Failed to load team members')
      setTeamMembers([])
      setTotalResults(0)
    } finally {
      setLoading(false)
    }
  }

  // Fetch team members data
  useEffect(() => {
    fetchTeamMembers()
  }, [])

  // Helper function to generate initials from name
  const getInitials = (name: string): string => {
    if (!name) return '??'
    return name
      .split(' ')
      .map(word => word.charAt(0).toUpperCase())
      .join('')
      .substring(0, 3)
  }

  // Helper function to format date
  const formatDate = (dateString: string | null): string => {
    if (!dateString) return 'N/A'
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      })
    } catch {
      return dateString
    }
  }

  const getStatusStyles = (status: string): string => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'bg-transparent text-green-800 border-green-200'
      case 'waiting for approval':
      case 'pending':
        return 'bg-transparent text-purple-600 border-purple-200'
      case 'waiting':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'expired':
      case 'inactive':
        return 'bg-red-100 text-red-800 border-red-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getInitialsColor = (name: string): string => {
    const colors = [
      'bg-orange-500 text-white',
      'bg-blue-500 text-white',
      'bg-green-500 text-white',
      'bg-purple-500 text-white',
      'bg-pink-500 text-white'
    ]
    return colors[(name?.length || 0) % colors.length]
  }

  // Filter team members based on search query
  const filteredMembers = teamMembers.filter(
    (member: TeamMember) =>
      member.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Paginate filtered results
  const startIndex = (currentPage - 1) * pageSize
  const paginatedMembers = filteredMembers.slice(
    startIndex,
    startIndex + pageSize
  )
  const totalPages = Math.ceil(filteredMembers.length / pageSize)

  // Reset to first page when search query changes
  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery])

  // Event handlers with proper typing
  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setSearchQuery(e.target.value)
  }

  const handlePageSizeChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    setPageSize(Number(e.target.value))
  }

  const handleRetry = (): void => {
    window.location.reload()
  }

  const handlePreviousPage = (): void => {
    setCurrentPage(Math.max(1, currentPage - 1))
  }

  const handleNextPage = (): void => {
    setCurrentPage(Math.min(totalPages, currentPage + 1))
  }

  const handlePageClick = (pageNumber: number): void => {
    setCurrentPage(pageNumber)
  }

  const handleDelete = (member: TeamMember): void => {
    setSelectedMemberEmail(member.email)
    setShowDeleteMemberModal(true)
  }

  const handleMakeAdmin = (member: TeamMember): void => {
    setSelectedMemberEmail(member.email)
    setShowPromoteMemberModal(true)
  }

  if (loading) {
    return (
      <div className='mx-auto w-full max-w-7xl bg-white p-6'>
        <div className='flex items-center justify-center py-12'>
          <Loader2 className='h-8 w-8 animate-spin text-orange-500' />
          <span className='ml-2 text-gray-600'>Loading team members...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className='mx-auto w-full max-w-7xl bg-white p-6'>
        <div className='flex items-center justify-center py-12'>
          <div className='text-center'>
            <p className='mb-2 text-red-600'>{error}</p>
            <Button onClick={handleRetry} variant='plainOrange'>
              Retry
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='mx-auto w-full max-w-7xl bg-white p-6'>
      {/* Header with Search and Add Button */}
      <div className='mb-6 flex flex-wrap items-center justify-between gap-4 md:gap-0'>
        <FormInput
          id='team-member-search'
          placeholder='Search by team members...'
          icon={Search}
          type='text'
          // value={searchQuery || ''}
          // onChange={()=> handleSearchChange}
          iconClassName='absolute top-1/2 right-4 transform -translate-y-1/2 text-neutral-500'
          variant='plain'
          className='w-full sm:w-80'
        />
        <Button
          variant='plainOrange'
          className='flex items-center gap-2'
          size='plain'
          onClick={() => {
            setShowAddMemberModal(true)
          }}
        >
          <Plus className='h-4 w-4' />
          Add Member
        </Button>
      </div>

      {/* Table Container */}
      <div className='mt-4 overflow-hidden rounded-2xl border border-gray-200'>
        <Table className='w-full'>
          <TableHeader>
            <TableRow className='bg-gray-10'>
              <TableHead className='min-w-[180px] whitespace-nowrap px-2 text-left text-xs font-medium uppercase tracking-wider text-gray-300'>
                Team Member
              </TableHead>
              <TableHead className='min-w-[160px] whitespace-nowrap px-2 text-left text-xs font-medium uppercase tracking-wider text-gray-300'>
                Email
              </TableHead>
              <TableHead className='min-w-[140px] whitespace-nowrap px-2 text-left text-xs font-medium uppercase tracking-wider text-gray-300'>
                Role
              </TableHead>
              <TableHead className='min-w-[120px] whitespace-nowrap px-2 text-left text-xs font-medium uppercase tracking-wider text-gray-300'>
                Credits Spent
              </TableHead>
              <TableHead className='min-w-[200px] whitespace-nowrap px-2 text-left text-xs font-medium uppercase tracking-wider text-gray-300'>
                Created Date
              </TableHead>
              <TableHead className='min-w-[120px] whitespace-nowrap px-2 text-left text-xs font-medium uppercase tracking-wider text-gray-300'>
                Status
              </TableHead>
              <TableHead className='min-w-[50px] px-2 text-left text-xs font-medium uppercase tracking-wider text-gray-300'></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className='divide-y divide-gray-200 bg-white'>
            {paginatedMembers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className='px-4 py-12 text-center'>
                  <div className='text-gray-500'>
                    {searchQuery
                      ? 'No team members found matching your search.'
                      : 'No team members found.'}
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              paginatedMembers.map((member: TeamMember) => (
                <TableRow key={member.id || member.email}>
                  <TableCell className='px-4 py-2'>
                    <div className='flex items-center gap-3'>
                      <div
                        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${getInitialsColor(member.name)}`}
                      >
                        {getInitials(member.name)}
                      </div>
                      <div>
                        <div className='font-regular text-sm text-gray-900'>
                          {member.name || 'Unknown User'}
                        </div>
                        {member.roleType === 'AGENCY_OWNER' && (
                          <div className='mt-1 inline-block rounded-md bg-gray-50 px-2 py-1 text-xs text-gray-600'>
                            {formatRoleName(member.roleType)}
                          </div>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className='whitespace-normal break-words px-4 py-2 text-sm text-gray-900'>
                    {member.email || 'N/A'}
                  </TableCell>
                  <TableCell className='px-4 py-2 text-sm text-gray-900'>
                    {formatRoleName(member.role) || 'User'}
                  </TableCell>
                  <TableCell className='px-4 py-2'>
                    <span className='text-sm font-semibold text-orange-600'>
                      {member.credits || member.creditsSpent || 0}
                    </span>
                  </TableCell>
                  <TableCell className='whitespace-nowrap px-4 py-2 text-sm text-gray-900'>
                    {formatDate(
                      member.createdDate || member.createdAt || member.invitedAt
                    )}
                  </TableCell>
                  <TableCell className='px-4 py-2'>
                    <span
                      className={`font-regular inline-flex items-center rounded-md border px-2 py-1 text-xs ${getStatusStyles(member.status)}`}
                    >
                      {member.status
                        ? member.status.charAt(0).toUpperCase() +
                          member.status.slice(1)
                        : 'Unknown'}
                    </span>
                  </TableCell>
                  <TableCell className='px-4 py-2'>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <div className='cursor-pointer p-1 text-gray-400 transition-colors hover:text-gray-600'>
                          <MoreHorizontal className='h-4 w-4' />
                        </div>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent className='mt-1 w-48 max-w-[160px] rounded-md border border-gray-200 bg-white shadow-lg'>
                        <DropdownMenuItem
                          className='cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
                          onClick={() => handleMakeAdmin(member)}
                        >
                          <PartyPopper className='me-2 h-4 w-4 text-gray-500' />
                          Make Admin
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className='cursor-pointer px-4 py-2 text-sm text-red-600 hover:bg-red-100 hover:text-red-700'
                          onClick={() => handleDelete(member)}
                        >
                          <Trash2 className='me-2 h-4 w-4 text-gray-500' />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className='mt-4 flex items-center justify-between px-4'>
        <div className='flex items-center gap-5 text-sm text-gray-500'>
          <div>
            <span className='text-xs font-normal text-gray-600'>
              {filteredMembers.length} Results :
            </span>
          </div>
          <div className='flex items-center gap-2'>
            <span className='text-sm font-semibold text-gray-900'>Show:</span>
            <select
              value={pageSize}
              onChange={handlePageSizeChange}
              className='rounded border border-gray-300 px-3 py-1 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500'
            >
              {[5, 10, 20, 30, 40, 50].map((size: number) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        </div>

        {totalPages > 1 && (
          <div className='flex items-center gap-2'>
            <Button
              onClick={handlePreviousPage}
              disabled={currentPage <= 1}
              variant='plain'
              size='plain'
              className='rounded-full p-1 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50'
            >
              <ChevronLeft className='h-4 w-4 text-gray-600' />
            </Button>

            {/* Page Numbers */}
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i: number) => {
              let pageNumber: number
              if (totalPages <= 5) {
                pageNumber = i + 1
              } else if (currentPage <= 3) {
                pageNumber = i + 1
              } else if (currentPage >= totalPages - 2) {
                pageNumber = totalPages - 4 + i
              } else {
                pageNumber = currentPage - 2 + i
              }

              return (
                <Button
                  key={pageNumber}
                  onClick={() => handlePageClick(pageNumber)}
                  variant='plain'
                  size='plain'
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                    currentPage === pageNumber
                      ? 'bg-orange-500 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {pageNumber}
                </Button>
              )
            })}

            {totalPages > 5 && currentPage < totalPages - 2 && (
              <>
                <span className='px-1 text-sm font-semibold text-gray-600'>
                  ...
                </span>
                <Button
                  onClick={() => handlePageClick(totalPages)}
                  variant='plain'
                  size='plain'
                  className='flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold text-gray-600 hover:bg-gray-100'
                >
                  {totalPages}
                </Button>
              </>
            )}

            <Button
              onClick={handleNextPage}
              disabled={currentPage >= totalPages}
              variant='plain'
              size='plain'
              className='rounded-full p-1 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50'
            >
              <ChevronRight className='h-4 w-4 text-gray-600' />
            </Button>
          </div>
        )}
      </div>
      {showDeleteMemberModal && selectedMemberEmail && (
        <ModalDeleteTeamMember
          email={selectedMemberEmail}
          onClose={() => {
            setShowDeleteMemberModal(false)
            setSelectedMemberEmail(null)
          }}
          onSuccess={fetchTeamMembers}
        />
      )}
      {showPromoteMemberModal && selectedMemberEmail && (
        <ModalPromoteTeamMember
          email={selectedMemberEmail}
          onClose={() => {
            setShowPromoteMemberModal(false)
            setSelectedMemberEmail(null)
          }}
          onSuccess={fetchTeamMembers}
        />
      )}
      {showAddMemberModal && (
        <ModalAddTeamMember
          onClose={() => {
            setShowAddMemberModal(false)
          }}
          onSuccess={fetchTeamMembers}
        />
      )}
    </div>
  )
}

export default TeamMemberTable
