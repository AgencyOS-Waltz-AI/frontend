import React, { useState, useEffect, Fragment } from 'react'
import Button from '@/components/ui/Button'
import Label from '@/components/ui/Label'
import { MoreVertical, Globe, Plus, X, Copy, Trash } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useToast } from '@/hooks/use-toast'
import { availabilityApi } from '../api/availability'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem
} from '@/components/ui/dropdown-menu'
import { handleApiError } from '@/utils/utils'
import { useCal } from '../UnifiedCalProvider'
import { availabilityAsString } from '@/lib/availability'
import { ISchedule } from '../types/availability'
import { Loading } from '../ui/loading'

export default function AvailabilityPage() {
  const router = useRouter()
  const [showModal, setShowModal] = useState(false)
  const [newScheduleName, setNewScheduleName] = useState('')
  const { schedules, setSchedules } = useCal()
  const [isLoading, setIsLoading] = useState(true)
  const [operationState, setOperationState] = useState({
    loading: false,
    type: null as 'create' | 'duplicate' | 'delete' | null,
    scheduleId: null as number | null
  })
  const { toast } = useToast()

  const fetchSchedules = async () => {
    try {
      const response = await availabilityApi.getSchedules()
      setSchedules(response.data)
    } catch (error: unknown) {
      handleApiError(error, 'Failed to fetch availability')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddSchedule = async () => {
    if (!newScheduleName.trim()) return

    setOperationState({ loading: true, type: 'create', scheduleId: null })
    try {
      const newSchedule = {
        name: newScheduleName,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        isDefault: schedules.length === 0
      }

      const response = await availabilityApi.createSchedule(newSchedule)
      setSchedules(prev => [...prev, response.data])
      setShowModal(false)
      setNewScheduleName('')
      router.push(`/cal/availability/${response.data.id}`)

      toast({
        title: 'Success',
        description: 'Availability created successfully'
      })
    } catch (error: unknown) {
      handleApiError(error, 'Failed to create availability')
    } finally {
      setOperationState({ loading: false, type: null, scheduleId: null })
    }
  }

  const handleDuplicate = async (schedule: ISchedule) => {
    setOperationState({
      loading: true,
      type: 'duplicate',
      scheduleId: schedule.id
    })
    try {
      const newSchedule = {
        name: schedule.name + ' (Copy)',
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        isDefault: false
      }

      const response = await availabilityApi.duplicateSchedule(
        Number(schedule.id),
        newSchedule
      )
      setSchedules(prev => [...prev, response.data])
      router.push(`/cal/availability/${response.data.id}`)

      toast({
        title: 'Success',
        description: 'Schedule duplicated successfully'
      })
    } catch (error: unknown) {
      handleApiError(error, 'Failed to duplicate availability')
    } finally {
      setOperationState({ loading: false, type: null, scheduleId: null })
    }
  }

  const handleDelete = async (scheduleId: number) => {
    // Check if there's only one schedule remaining
    if (schedules.length <= 1) {
      toast({
        title: 'Cannot delete schedule',
        description: 'You are required to have at least one schedule',
        variant: 'destructive'
      })
      return
    }

    setOperationState({ loading: true, type: 'delete', scheduleId })
    try {
      const {
        data: { newDefaultId }
      } = await availabilityApi.deleteSchedule(scheduleId)

      setSchedules(prev => {
        const filtered = prev.filter(s => s.id !== scheduleId)
        if (newDefaultId) {
          return filtered.map(s =>
            s.id === newDefaultId ? { ...s, isDefault: true } : s
          )
        }
        return filtered
      })

      toast({
        title: 'Success',
        description: 'Schedule deleted successfully'
      })
    } catch (error: unknown) {
      handleApiError(error, 'Failed to delete availability')
    } finally {
      setOperationState({ loading: false, type: null, scheduleId: null })
    }
  }

  useEffect(() => {
    fetchSchedules()
  }, [])

  if (isLoading) {
    return <Loading />
  }

  return (
    <div className='min-h-screen w-full bg-white p-8'>
      {/* Header */}
      <div className='mb-6 flex items-center justify-between'>
        <div>
          <h1 className='mb-1 text-2xl font-bold'>Availability</h1>
          <p className='text-sm text-gray-600'>
            Configure times when you are available for bookings.
          </p>
        </div>
        <Button
          variant='primary'
          size='primary'
          className='flex items-center gap-2 !rounded-full px-6 py-2 text-base font-semibold'
          onClick={() => setShowModal(true)}
          disabled={operationState.loading}
        >
          <Plus size={20} /> New
        </Button>
      </div>
      {/* Schedule List */}
      <div className='flex flex-col gap-4'>
        {schedules.map(schedule => (
          <div
            key={schedule.id}
            className={`flex cursor-pointer flex-col gap-2 rounded-xl border border-gray-200 bg-white px-6 py-4 shadow-sm ${operationState.loading ? 'pointer-events-none opacity-50' : ''}`}
            onClick={e => {
              if (operationState.loading) return
              if (
                (e.target as HTMLElement).closest('.menu-trigger') ||
                (e.target as HTMLElement).closest('.dropdown-menu-content')
              )
                return
              router.push(`/cal/availability/${schedule.id}`)
            }}
          >
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <span className='text-base font-semibold'>{schedule.name}</span>
                {schedule.isDefault && (
                  <span className='rounded bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700'>
                    Default
                  </span>
                )}
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div
                    className='menu-trigger flex h-8 w-8 cursor-pointer items-center justify-center rounded-full p-0.5 hover:bg-gray-100 sm:h-9 sm:w-9'
                    onClick={e => e.stopPropagation()}
                  >
                    <MoreVertical size={18} />
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align='end'
                  className='dropdown-menu-content w-40 rounded-lg border border-gray-200 bg-white shadow-lg'
                >
                  <DropdownMenuItem
                    className={`flex cursor-pointer items-center gap-2 ${operationState.loading ? 'pointer-events-none opacity-50' : ''}`}
                    onClick={e => {
                      e.stopPropagation()
                      if (!operationState.loading) {
                        handleDuplicate(schedule)
                      }
                    }}
                  >
                    <Copy className='h-4 w-4' /> Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className={`flex cursor-pointer items-center gap-2 text-red-600 focus:text-red-700 ${operationState.loading ? 'pointer-events-none opacity-50' : ''}`}
                    onClick={e => {
                      e.stopPropagation()
                      if (!operationState.loading) {
                        handleDelete(schedule.id!)
                      }
                    }}
                  >
                    <Trash className='h-4 w-4' /> Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className='text-sm text-gray-600'>
              {schedule.schedule
                .filter(availability => availability.days?.length)
                .map(availability =>
                  availabilityAsString(
                    {
                      days: availability.days,
                      startTime: new Date(availability.startTime),
                      endTime: new Date(availability.endTime)
                    },
                    {
                      locale: 'en-US',
                      hour12: true
                    }
                  )
                )
                .map((availabilityString, index) => (
                  <Fragment key={index}>
                    {availabilityString}
                    <br />
                  </Fragment>
                ))}
            </div>
            <div className='flex items-center gap-2 text-sm text-gray-500'>
              <Globe size={16} />
              {schedule.timeZone}
            </div>
          </div>
        ))}
      </div>
      {/* Add New Schedule Modal */}
      {showModal && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30'>
          <div className='relative w-full max-w-md rounded-xl bg-white p-8 shadow-lg'>
            <Button
              variant='clear'
              size='icon'
              className='absolute right-4 top-4 text-gray-400 hover:text-gray-600'
              onClick={() => setShowModal(false)}
              aria-label='Close'
            >
              <X size={22} />
            </Button>
            <h2 className='mb-6 text-xl font-semibold'>Add a new schedule</h2>
            <Label
              text='Name'
              className='mb-1 block text-sm font-medium text-gray-900'
            />
            <input
              type='text'
              className='mb-6 w-full rounded-lg border px-4 py-2'
              placeholder='Working hours'
              value={newScheduleName}
              onChange={e => setNewScheduleName(e.target.value)}
            />
            <div className='mt-4 flex justify-end gap-2'>
              <Button
                variant='secondary'
                size='primary'
                onClick={() => setShowModal(false)}
              >
                Close
              </Button>
              <Button
                variant='primary'
                size='primary'
                onClick={handleAddSchedule}
                disabled={!newScheduleName.trim() || operationState.loading}
                loading={
                  operationState.loading && operationState.type === 'create'
                }
              >
                Continue
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
