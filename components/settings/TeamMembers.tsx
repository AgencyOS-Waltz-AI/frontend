import React, {
  useState,
  useEffect,
  ChangeEvent,
  useCallback,
  useRef,
  useMemo
} from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Plus,
  MoreHorizontal,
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
import { debounce } from 'lodash'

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
  createdAt: string
  creditUsage: number
}

interface ApiResponse {
  results: ApiMember[]
  total?: number
  totalPages?: number
  currentPage?: number
}

const TeamMemberTable: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(5)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState<string>('')
  const searchInputRef = useRef<HTMLInputElement>(null)
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [totalResults, setTotalResults] = useState<number>(0)
  const [totalPages, setTotalPages] = useState<number>(0)
  const [showDeleteMemberModal, setShowDeleteMemberModal] =
    React.useState(false)
  const [selectedMemberEmail, setSelectedMemberEmail] = useState<string | null>(
    null
  )
  const [showPromoteMemberModal, setShowPromoteMemberModal] =
    React.useState(false)
  const [showAddMemberModal, setShowAddMemberModal] = React.useState(false)

  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        setDebouncedSearchQuery(value)
      }, 1000),
    []
  )

  useEffect(() => {
    const searchInput = searchInputRef.current
    if (!searchInput) return

    const debouncedSearch = debounce((value: string) => {
      setDebouncedSearchQuery(value)
    }, 500)

    const handleSearchInput = () => {
      const value = searchInput.value
      setSearchQuery(value)
      debouncedSearch(value)
    }

    const handleEnterKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        debouncedSearch.flush()
      }
    }

    searchInput.addEventListener('input', handleSearchInput)
    searchInput.addEventListener('keydown', handleEnterKey)

    return () => {
      searchInput.removeEventListener('input', handleSearchInput)
      searchInput.removeEventListener('keydown', handleEnterKey)
      debouncedSearch.cancel()
    }
  }, [])

  // Reset to first page when search query changes
  useEffect(() => {
    if (debouncedSearchQuery !== searchQuery) return
    setCurrentPage(1)
  }, [debouncedSearchQuery])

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
      credits: member.creditUsage || 0,
      creditsSpent: member.creditUsage || 0,
      createdDate: member.createdAt,
      createdAt: member.createdAt,
      invitedAt: member.createdAt,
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

  const fetchTeamMembers = useCallback(async (): Promise<void> => {
    try {
      const user = getUserData()
      if (!user) {
        throw new Error('User not found')
      }

      setLoading(true)
      setError(null)

      // Call API with query parameters
      const data: ApiResponse = await getInviteTeamMembers(
        user.agencyId || '',
        {
          page: currentPage,
          limit: pageSize,
          search: debouncedSearchQuery.trim() || undefined
        }
      )

      // Map the API response to the expected format
      const mappedMembers = mapApiResponseToTeamMembers(data)
      setTeamMembers(mappedMembers)
      setTotalResults(data.total || mappedMembers.length)
      setTotalPages(
        data.totalPages ||
          Math.ceil((data.total || mappedMembers.length) / pageSize)
      )
    } catch (err) {
      console.error('Error fetching team members:', err)
      setError('Failed to load team members')
      setTeamMembers([])
      setTotalResults(0)
      setTotalPages(0)
    } finally {
      setLoading(false)
    }
  }, [currentPage, pageSize, debouncedSearchQuery])

  // Fetch team members data when dependencies change
  useEffect(() => {
    fetchTeamMembers()
  }, [fetchTeamMembers])

  // initials function
  const getInitials = (name: string): string => {
    if (!name) return '??'
    return name
      .split(' ')
      .map(word => word.charAt(0).toUpperCase())
      .join('')
      .substring(0, 3)
  }

  // function to format date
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
  
  const handlePageSizeChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    const newPageSize = Number(e.target.value)
    setPageSize(newPageSize)
    setCurrentPage(1)
  }

  const handleRetry = (): void => {
    fetchTeamMembers()
  }

  const handlePreviousPage = (): void => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNextPage = (): void => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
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
      <div className='relative mb-6 flex flex-wrap items-center justify-between gap-4 lg:gap-0'>
        <Search className='absolute left-2 top-2 h-5 w-5 text-gray-500 lg:top-3.5' />
        <input
          ref={searchInputRef}
          id='team-member-search'
          type='text'
          placeholder='Search by team members...'
          className='w-full rounded-full border border-neutral-300 px-4 py-2 ps-8 text-sm focus:border-blue-500 focus:outline-none sm:w-80 lg:w-[240px]'
          onChange={e => {
            const value = e.target.value
            setSearchQuery(value)
            debouncedSearch(value)
          }}
          onKeyDown={e => {
            if (e.key === 'Enter') debouncedSearch.flush()
          }}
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
      {loading ? (
        <div className='mx-auto w-full max-w-7xl bg-white p-6'>
          <div className='flex items-center justify-center py-12'>
            <Loader2 className='h-8 w-8 animate-spin text-orange-500' />
            <span className='ml-2 text-gray-600'>Loading team members...</span>
          </div>
        </div>
      ) : (
        <>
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
                {teamMembers.length === 0 ? (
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
                  teamMembers.map((member: TeamMember) => (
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
                          member.createdDate ||
                            member.createdAt ||
                            member.invitedAt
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
                              Remove Member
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
                  {totalResults} Results :
                </span>
              </div>
              <div className='flex items-center gap-2'>
                <span className='text-sm font-semibold text-gray-900'>
                  Show:
                </span>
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
                {Array.from(
                  { length: Math.min(totalPages, 5) },
                  (_, i: number) => {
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
                  }
                )}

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
        </>
      )}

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
