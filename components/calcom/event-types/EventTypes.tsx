import { SearchIcon } from '@/app/(main)/crm/journey/_components/icons/SearchIcon'
import { useCal } from '@/components/calcom/UnifiedCalProvider'
import BinIcon from '@/components/icons/BinIcon'
import Clock3 from '@/components/icons/Clock3'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import FormInput from '@/components/ui/Forms/FormInput'
import { Switch } from '@/components/ui/switch'
import { toast } from '@/hooks/use-toast'
import { handleApiError } from '@/utils/utils'
import {
  AlertCircle,
  Copy as DuplicateIcon,
  MoreVertical,
  Pen,
  Plus
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'
import { calcomApi } from '../api/client'
import { IEventType, TCreateEventForm } from '../types/event'
import { Loading } from '../ui/loading'
import { CopyButton, PreviewButton } from './constants'
import CreateEventTypeModal from './CreateEventTypeModal'
import EmptyEventTypes, { EmptyIcon } from './EmptyEventTypes'

export default function EventTypes() {
  const router = useRouter()
  const [search, setSearch] = React.useState('')
  const [showDeleteId, setShowDeleteId] = React.useState<number | null>(null)
  const { eventTypes, setEventTypes, sanitizeUserName } = useCal()
  const [showCreateModal, setShowCreateModal] = React.useState(false)
  const [creating, setCreating] = React.useState(false)
  const [loading, setLoading] = React.useState(true)
  const [togglingVisibility, setTogglingVisibility] = React.useState<number[]>(
    []
  )
  const [duplicateEvent, setDuplicateEvent] = React.useState<IEventType | null>(
    null
  )
  const [createForm, setCreateForm] = React.useState<TCreateEventForm>({
    title: '',
    description: '',
    duration: '15',
    slug: '',
    hasEditedSlug: false
  })

  const filtered = eventTypes.filter(e => {
    if (!e) return false
    return (
      (e.title?.toLowerCase() || '').includes(search.toLowerCase()) ||
      (e.description?.toLowerCase() || '').includes(search.toLowerCase())
    )
  })

  const handleDelete = async (id: number) => {
    try {
      await calcomApi.deleteEventType(id)
      setEventTypes(prev => prev.filter(e => e.id !== id))
      setShowDeleteId(null)
      toast({ variant: 'success', title: 'Event type deleted.' })
    } catch (error) {
      handleApiError(error, 'Failed to delete event type')
    }
  }

  const handleVisibilityToggle = async (event: IEventType) => {
    setTogglingVisibility(prev => [...prev, event.id])
    try {
      await calcomApi.updateEventTypeAPI(event.id, {
        ...event,
        hidden: !event.hidden
      })
      setEventTypes(prev =>
        prev.map(e => (e.id === event.id ? { ...e, hidden: !e.hidden } : e))
      )
      toast({
        variant: 'success',
        title: event.hidden ? 'Event visible' : 'Event hidden'
      })
    } catch (error) {
      handleApiError(error, 'Failed to update event visibility')
      // Revert the UI state if the API call fails
      setEventTypes(prev => [...prev])
    } finally {
      setTogglingVisibility(prev => prev.filter(id => id !== event.id))
    }
  }

  const generateSlugFromTitle = (
    title: string,
    isDuplicate: boolean = false
  ) => {
    const baseSlug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '')
    return isDuplicate ? `${baseSlug}-copy` : baseSlug
  }

  const handleCreate = async () => {
    setCreating(true)
    try {
      const finalSlug =
        createForm.slug ||
        generateSlugFromTitle(createForm.title, !!duplicateEvent)

      // Check if the slug already exists
      const slugExists = eventTypes.some(event => event.slug === finalSlug)
      if (slugExists) {
        toast({
          title: 'URL already exists',
          description:
            'Please choose a different URL as this one is already taken.',
          variant: 'destructive',
          duration: 3000
        })
        setCreating(false)
        return
      }
      const eventTypeToCreate = duplicateEvent
        ? calcomApi.cloneEventType
        : calcomApi.createEventType

      await eventTypeToCreate({
        ...(duplicateEvent?.id && { eventId: duplicateEvent?.id }),
        title: createForm.title,
        description: createForm.description,
        length: Number(createForm.duration),
        slug: finalSlug
      })

      // Refetch event types after successful creation
      const response = await calcomApi.getEventTypes()
      setEventTypes(response.data || [])

      setShowCreateModal(false)
      setCreateForm({
        title: '',
        description: '',
        duration: '15',
        slug: '',
        hasEditedSlug: false
      })
      setDuplicateEvent(null)
      setSearch('')
      toast({
        title: duplicateEvent ? 'Event type duplicated!' : 'Event type created!'
      })
    } catch (error) {
      handleApiError(
        error,
        duplicateEvent
          ? 'Failed to duplicate event type'
          : 'Failed to create event type'
      )
    } finally {
      setCreating(false)
    }
    router.push(`/cal/event-types`)
  }

  // Fetch event types on component mount
  useEffect(() => {
    const fetchEventTypes = async () => {
      try {
        const response = await calcomApi.getEventTypes()
        const data = response.data || []
        setEventTypes(data)
      } catch (error) {
        handleApiError(error, 'Failed to fetch event types')
      } finally {
        setLoading(false)
      }
    }

    fetchEventTypes()
  }, [setEventTypes])

  // Add useEffect to update slug when title changes
  useEffect(() => {
    if (!createForm.hasEditedSlug) {
      const newSlug = createForm.title
        ? duplicateEvent
          ? createForm.title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/(^-|-$)+/g, '') + '-copy'
          : createForm.title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/(^-|-$)+/g, '')
        : 'profile-name'
      setCreateForm(prev => ({ ...prev, slug: newSlug }))
    }
  }, [createForm.title, duplicateEvent, createForm.hasEditedSlug])

  // Loading state
  if (loading) {
    return <Loading />
  }

  // Empty state
  if (eventTypes.length === 0) {
    return (
      <>
        <EmptyEventTypes onCreate={() => setShowCreateModal(true)} />
        {showCreateModal && (
          <CreateEventTypeModal
            show={showCreateModal}
            onClose={() => {
              setShowCreateModal(false)
              setDuplicateEvent(null)
              setCreateForm({
                title: '',
                description: '',
                duration: '15',
                slug: '',
                hasEditedSlug: false
              })
            }}
            onSubmit={handleCreate}
            createForm={createForm}
            setCreateForm={setCreateForm}
            duplicateEvent={duplicateEvent}
            creating={creating}
          />
        )}
      </>
    )
  }

  // List state
  return (
    <div className='flex min-h-screen w-full flex-col p-2 sm:p-4 md:p-6 lg:p-8'>
      <div className='mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h1 className='mb-1 text-lg font-bold sm:text-xl md:text-2xl'>
            Event Types
          </h1>
          <p className='text-xs text-gray-600 sm:text-sm'>
            Create events to share for people to book on your calendar.
          </p>
        </div>
        <Button
          variant='primary'
          size='primary'
          className='flex w-full items-center !rounded-full text-sm font-semibold sm:w-auto sm:text-base'
          style={{
            display: 'flex',
            minWidth: '100px',
            padding: '8px 20px',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '4px'
          }}
          onClick={() => setShowCreateModal(true)}
        >
          <Plus size={18} className='sm:h-5 sm:w-5' /> New
        </Button>
      </div>
      <div className='mb-4 flex w-full items-center rounded-full border border-gray-200 bg-white px-3 sm:mb-6 sm:max-w-56'>
        <SearchIcon className='mr-2 h-4 w-4 text-gray-400 sm:h-5 sm:w-5' />
        <FormInput
          id='event-type-search'
          type='text'
          placeholder='Search'
          {...{
            value: search,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
              setSearch(e.target.value)
          }}
          className='border-0 bg-transparent px-0 py-1.5 text-sm shadow-none focus:outline-none focus:ring-0 sm:py-2 sm:text-base'
          wrapperClassName='flex-1'
          icon={undefined}
          label={undefined}
        />
      </div>
      <div className='flex flex-col gap-3 sm:gap-4'>
        {filtered.length === 0 ? (
          <div className='mt-6 flex flex-1 flex-col items-center justify-center px-2 sm:mt-8 md:mt-16 md:px-4'>
            <div className='mb-3 md:mb-6'>
              <EmptyIcon />
            </div>
            <h2 className='mb-2 text-center text-[14px] font-semibold sm:text-[16px] md:text-[18px]'>
              No results found for &quot;{search}&quot;
            </h2>
            <p className='mb-4 max-w-md text-center text-xs text-gray-500 sm:text-sm md:mb-6'>
              Event types enable you to share links that show available times on
              your calendar and allow people to make bookings with you.
            </p>
            <Button
              variant='primary'
              size='primary'
              className='!rounded-full px-4 py-1.5 text-sm font-semibold sm:px-6 sm:py-2 sm:text-base md:px-8'
              onClick={() => setShowCreateModal(true)}
            >
              Create
            </Button>
          </div>
        ) : (
          filtered.map(event => (
            <div
              key={event.id}
              className='relative flex flex-col rounded-xl border border-gray-200 bg-white px-3 py-3 shadow-sm transition sm:px-4 sm:py-4 md:px-6'
              onDoubleClick={() =>
                router.push(`/cal/event-types/${event.id}/edit`)
              }
              style={{ cursor: 'pointer' }}
            >
              <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4'>
                <div className='flex flex-col gap-1'>
                  <div className='flex flex-wrap items-center gap-1 sm:gap-2'>
                    <span className='text-sm font-semibold sm:text-base'>
                      {event.title}
                    </span>
                    <span className='text-xs text-gray-400 sm:text-sm'>
                      /{event.slug}
                    </span>
                  </div>
                  <span className='text-xs text-gray-500 sm:text-sm'>
                    {event.description}
                  </span>
                </div>
                <div className='flex flex-wrap items-center gap-2'>
                  {event.hidden && (
                    <span className='rounded bg-gray-200 px-1.5 py-0.5 text-[10px] text-gray-500 sm:px-2 sm:text-xs'>
                      Hidden
                    </span>
                  )}
                  <Switch
                    className='mr-1 sm:mr-2'
                    checked={!event.hidden}
                    onCheckedChange={() => handleVisibilityToggle(event)}
                    disabled={togglingVisibility.includes(event.id)}
                  />
                  <div className='flex items-center gap-1'>
                    <PreviewButton
                      slug={event.slug}
                      userName={sanitizeUserName}
                    />
                    <CopyButton slug={event.slug} userName={sanitizeUserName} />
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <div
                          className='flex h-8 w-8 cursor-pointer items-center justify-center rounded-full p-0.5 hover:bg-gray-100 sm:h-9 sm:w-9'
                          title='More actions'
                        >
                          <MoreVertical size={18} className='sm:h-5 sm:w-5' />
                        </div>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align='end'>
                        <DropdownMenuItem
                          className='cursor-pointer text-sm'
                          onClick={() =>
                            router.push(`/cal/event-types/${event.id}/edit`)
                          }
                        >
                          <Pen size={14} className='mr-2 sm:h-4 sm:w-4' /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className='cursor-pointer text-sm'
                          onClick={() => {
                            setDuplicateEvent(event)
                            setCreateForm({
                              title: event.title,
                              description: event.description || '',
                              duration: event.length.toString(),
                              slug: event.slug,
                              hasEditedSlug: false
                            })
                            setShowCreateModal(true)
                          }}
                        >
                          <DuplicateIcon
                            size={14}
                            className='mr-2 sm:h-4 sm:w-4'
                          />{' '}
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => setShowDeleteId(event.id)}
                          className='cursor-pointer text-sm text-red-600'
                        >
                          <BinIcon className='mr-2 h-4 w-4' /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
              <div className='mt-2 flex w-fit items-center gap-3 rounded-[6px] bg-[#DBDEE1] px-1.5 py-0.5 sm:gap-4 sm:px-2 sm:py-1'>
                <span className='flex items-center gap-1 text-xs font-medium text-[#42474D] sm:text-sm'>
                  <Clock3 size={14} className='sm:h-4 sm:w-4' />
                  {event.length}m
                </span>
              </div>
              {/* Delete confirmation modal */}
              {showDeleteId === event.id && (
                <Modal
                  onClose={() => setShowDeleteId(null)}
                  title='Delete event type?'
                  TitleIcon={AlertCircle}
                  className='fixed left-1/2 top-20 flex w-[90%] -translate-x-1/2 transform flex-col items-center sm:w-auto'
                  hideHeaderMargin={true}
                  headerClassName='[&_.lucide-circle-alert]:text-primary'
                >
                  <div className='flex w-full flex-col text-center'>
                    <p className='mb-4 mt-2 text-xs text-gray-500 sm:mb-6 sm:text-sm'>
                      Anyone who you&apos;ve shared this link with will no
                      longer be able to book using it.
                    </p>
                    <div className='mt-4 flex justify-end gap-3 sm:gap-4'>
                      <Button
                        variant='clear'
                        size='primary'
                        className='px-3 py-1 text-sm sm:px-4 sm:py-1.5 sm:text-base'
                        onClick={() => setShowDeleteId(null)}
                      >
                        Cancel
                      </Button>
                      <Button
                        variant='oppositeDanger'
                        size='primary'
                        className='rounded-[28px] px-3 py-1 text-sm sm:px-4 sm:py-1.5 sm:text-base'
                        onClick={() => handleDelete(event.id)}
                      >
                        Yes, delete
                      </Button>
                    </div>
                  </div>
                </Modal>
              )}
            </div>
          ))
        )}
      </div>
      {showCreateModal && (
        <CreateEventTypeModal
          show={showCreateModal}
          onClose={() => {
            setShowCreateModal(false)
            setDuplicateEvent(null)
            setCreateForm({
              title: '',
              description: '',
              duration: '15',
              slug: '',
              hasEditedSlug: false
            })
          }}
          onSubmit={handleCreate}
          createForm={createForm}
          setCreateForm={setCreateForm}
          duplicateEvent={duplicateEvent}
          creating={creating}
        />
      )}
    </div>
  )
}
