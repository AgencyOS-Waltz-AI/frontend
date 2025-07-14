import { SearchIcon } from '@/app/(main)/crm/journey/_components/icons/SearchIcon'
import { useCal } from '@/components/calcom/UnifiedCalProvider'
import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import { toast } from '@/hooks/use-toast'
import { handleApiError } from '@/utils/utils'
import { Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'
import { calcomApi } from '../api/client'
import { IEventType, TCreateEventForm } from '../types/event'
import { Loading } from '../ui/loading'
import CreateEventTypeModal from './CreateEventTypeModal'
import EmptyEventTypes, { EmptyIcon } from './EmptyEventTypes'
import EventTypeCard from './EventTypeCard'

export default function EventTypes() {
  const router = useRouter()
  const [search, setSearch] = React.useState('')
  const [showDeleteId, setShowDeleteId] = React.useState<number | null>(null)
  const { eventTypes, setEventTypes } = useCal()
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
            <EventTypeCard
              key={event.id}
              event={event}
              onDelete={handleDelete}
              onDuplicate={(event) => {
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
              onVisibilityToggle={handleVisibilityToggle}
              togglingVisibility={togglingVisibility}
              showDeleteId={showDeleteId}
              setShowDeleteId={setShowDeleteId}
            />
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
