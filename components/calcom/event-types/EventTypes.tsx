import Button from '@/components/ui/Button'
import { Switch } from '@/components/ui/switch'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem
} from '@/components/ui/dropdown-menu'
import { toast } from '@/hooks/use-toast'
import {
  MoreVertical,
  Copy as DuplicateIcon,
  AlertCircle,
  Plus,
  Pen
} from 'lucide-react'
import EmptyEventTypes, { EmptyIcon } from './EmptyEventTypes'
import Modal from '@/components/shared/Modal'
import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import FormInput from '@/components/ui/Forms/FormInput'
import { SearchIcon } from '@/app/(main)/crm/journey/_components/icons/SearchIcon'
import BinIcon from '@/components/icons/BinIcon'
import { useCal } from '@/components/calcom/UnifiedCalProvider'
import Clock3 from '@/components/icons/Clock3'
import { calcomApi } from '../api/client'
import { handleApiError } from '@/utils/utils'
import { IEventType, TCreateEventForm } from '../types/event'
import { PreviewButton, CopyButton } from './constants'
import { Loading } from '../ui/loading'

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
      toast({ title: 'Event type deleted.' })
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
      toast({ title: event.hidden ? 'Event visible' : 'Event hidden' })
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
          <Modal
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
            title={
              duplicateEvent ? 'Duplicate Event Type' : 'Add a new event type'
            }
            className='max-w-[90%] sm:max-w-lg'
            headerClassName='[&_h3]:!text-xl'
            hideHeaderMargin={true}
          >
            <div className='mt-6 flex flex-col gap-4 md:mt-9'>
              <div>
                <div className='mb-2 text-sm text-[#5C6167]'>
                  Create a new event type for people to book times with.
                </div>
                <label className='mb-1 block text-sm font-medium'>Title</label>
                <input
                  type='text'
                  className='w-full rounded-lg border px-4 py-2'
                  placeholder='Quick Chat'
                  value={createForm.title}
                  onChange={e => {
                    const newTitle = e.target.value
                    setCreateForm(f => ({
                      ...f,
                      title: newTitle,
                      hasEditedSlug: false
                    }))
                  }}
                />
              </div>
              <div>
                <label className='mb-1 block text-sm font-medium'>URL</label>
                <div className='flex w-full items-center rounded-lg border px-4 py-2'>
                  <span className='text-gray-500'>https://waltzai.com/</span>
                  <input
                    type='text'
                    className='flex-1 border-0 bg-transparent outline-none focus:ring-0'
                    value={createForm.slug}
                    onChange={e => {
                      const newSlug = e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9-]+/g, '-')
                      setCreateForm(prev => ({
                        ...prev,
                        slug: newSlug,
                        hasEditedSlug: true
                      }))
                    }}
                  />
                </div>
              </div>
              <div>
                <label className='mb-1 block text-sm font-medium'>
                  Description
                </label>
                <textarea
                  className='w-full rounded-lg border px-4 py-2'
                  placeholder='A quick video meeting'
                  value={createForm.description}
                  onChange={e =>
                    setCreateForm(f => ({ ...f, description: e.target.value }))
                  }
                />
              </div>
              <div>
                <label className='mb-1 block text-sm font-medium'>
                  Duration
                </label>
                <input
                  type='number'
                  className='w-full rounded-lg border px-4 py-2'
                  placeholder='15'
                  value={createForm.duration}
                  onChange={e =>
                    setCreateForm(f => ({ ...f, duration: e.target.value }))
                  }
                />
              </div>
              <div className='mt-4 flex justify-end gap-2'>
                <Button
                  variant='clear'
                  size='primary'
                  className='px-4 py-1.5'
                  onClick={() => {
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
                  disabled={creating}
                >
                  Cancel
                </Button>
                <Button
                  variant='primary'
                  size='primary'
                  className='px-4 py-1.5'
                  onClick={handleCreate}
                  disabled={creating || !createForm.title.trim()}
                >
                  Continue
                </Button>
              </div>
            </div>
          </Modal>
        )}
      </>
    )
  }

  // List state
  return (
    <div className='flex min-h-screen w-full flex-col p-4 sm:p-6 md:p-8'>
      <div className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h1 className='mb-1 text-xl font-bold md:text-2xl'>Event Types</h1>
          <p className='text-sm text-gray-600'>
            Create events to share for people to book on your calendar.
          </p>
        </div>
        <Button
          variant='primary'
          size='primary'
          className='flex w-full items-center !rounded-full text-base font-semibold sm:w-auto'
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
          <Plus size={20} /> New
        </Button>
      </div>
      <div className='mb-6 flex w-full items-center rounded-full border border-gray-200 bg-white px-3 sm:max-w-56'>
        <SearchIcon className='mr-2 h-5 w-5 text-gray-400' />
        <FormInput
          id='event-type-search'
          type='text'
          placeholder='Search'
          {...{
            value: search,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
              setSearch(e.target.value)
          }}
          className='border-0 bg-transparent px-0 py-2 shadow-none focus:outline-none focus:ring-0'
          wrapperClassName='flex-1'
          icon={undefined}
          label={undefined}
        />
      </div>
      <div className='flex flex-col gap-4'>
        {filtered.length === 0 ? (
          <div className='mt-8 flex flex-1 flex-col items-center justify-center px-4 md:mt-16'>
            <div className='mb-4 md:mb-6'>
              <EmptyIcon />
            </div>
            <h2 className='mb-2 text-center text-[16px] font-semibold md:text-[18px]'>
              No results found for &quot;{search}&quot;
            </h2>
            <p className='mb-4 max-w-md text-center text-sm text-gray-500 md:mb-6'>
              Event types enable you to share links that show available times on
              your calendar and allow people to make bookings with you.
            </p>
            <Button
              variant='primary'
              size='primary'
              className='!rounded-full px-6 py-2 text-base font-semibold md:px-8'
              onClick={() => setShowCreateModal(true)}
            >
              Create
            </Button>
          </div>
        ) : (
          filtered.map(event => (
            <div
              key={event.id}
              className='relative flex flex-col rounded-xl border border-gray-200 bg-white px-4 py-4 shadow-sm transition sm:px-6'
            >
              <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                <div className='flex flex-col gap-1'>
                  <div className='flex flex-wrap items-center gap-2'>
                    <span className='text-base font-semibold'>
                      {event.title}
                    </span>
                    <span className='text-sm text-gray-400'>/{event.slug}</span>
                  </div>
                  <span className='text-sm text-gray-500'>
                    {event.description}
                  </span>
                </div>
                <div className='flex flex-wrap items-center gap-2'>
                  {event.hidden && (
                    <span className='rounded bg-gray-200 px-2 py-0.5 text-xs text-gray-500'>
                      Hidden
                    </span>
                  )}
                  <Switch
                    className='mr-2'
                    checked={!event.hidden}
                    onCheckedChange={() => handleVisibilityToggle(event)}
                    disabled={togglingVisibility.includes(event.id)}
                  />
                  <div className='flex items-center gap-1'>
                    <PreviewButton slug={event.slug} />
                    <CopyButton slug={event.slug} />
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          className='flex h-9 w-9 items-center justify-center rounded-full p-0.5 hover:bg-gray-100'
                          title='More actions'
                        >
                          <MoreVertical size={20} />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align='end'>
                        <DropdownMenuItem
                          className='cursor-pointer'
                          onClick={() =>
                            router.push(`/cal/event-types/${event.id}/edit`)
                          }
                        >
                          <Pen size={16} className='mr-2' /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className='cursor-pointer'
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
                          <DuplicateIcon size={16} className='mr-2' /> Duplicate
                        </DropdownMenuItem>
                        {/* <DropdownMenuItem className='cursor-pointer' onClick={() => toast({ title: 'Embed not implemented' })}>
                          <Code size={16} className="mr-2" /> Embed
                        </DropdownMenuItem> */}
                        <DropdownMenuItem
                          onClick={() => setShowDeleteId(event.id)}
                          className='cursor-pointer text-red-600'
                        >
                          <BinIcon className='mr-2' /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
              <div className='mt-2 flex w-fit items-center gap-4 rounded-[6px] bg-[#DBDEE1] px-2 py-1'>
                <span className='flex items-center gap-1 text-sm font-medium text-[#42474D]'>
                  <Clock3 size={16} />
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
                    <p className='mb-6 mt-2 text-sm text-gray-500'>
                      Anyone who you&apos;ve shared this link with will no
                      longer be able to book using it.
                    </p>
                    <div className='mt-4 flex justify-end gap-4'>
                      <Button
                        variant='clear'
                        size='primary'
                        className='px-4 py-1.5'
                        onClick={() => setShowDeleteId(null)}
                      >
                        Cancel
                      </Button>
                      <Button
                        variant='oppositeDanger'
                        size='primary'
                        className='rounded-[28px] px-4 py-1.5'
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
        <Modal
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
          title={
            duplicateEvent ? 'Duplicate Event Type' : 'Add a new event type'
          }
          className='max-w-[90%] sm:max-w-lg'
          headerClassName='[&_h3]:!text-xl'
          hideHeaderMargin={true}
        >
          <div className='mt-6 flex flex-col gap-4 md:mt-9'>
            <div>
              <div className='mb-2 text-sm text-[#5C6167]'>
                Create a new event type for people to book times with.
              </div>
              <label className='mb-1 block text-sm font-medium'>Title</label>
              <input
                type='text'
                className='w-full rounded-lg border px-4 py-2'
                placeholder='Quick Chat'
                value={createForm.title}
                onChange={e => {
                  const newTitle = e.target.value
                  setCreateForm(f => ({
                    ...f,
                    title: newTitle,
                    hasEditedSlug: false
                  }))
                }}
              />
            </div>
            <div>
              <label className='mb-1 block text-sm font-medium'>URL</label>
              <div className='flex w-full items-center rounded-lg border px-4 py-2'>
                <span className='text-gray-500'>https://waltzai.com/</span>
                <input
                  type='text'
                  className='flex-1 border-0 bg-transparent outline-none focus:ring-0'
                  value={createForm.slug}
                  onChange={e => {
                    const newSlug = e.target.value
                      .toLowerCase()
                      .replace(/[^a-z0-9-]+/g, '-')
                    setCreateForm(prev => ({
                      ...prev,
                      slug: newSlug,
                      hasEditedSlug: true
                    }))
                  }}
                />
              </div>
            </div>
            <div>
              <label className='mb-1 block text-sm font-medium'>
                Description
              </label>
              <textarea
                className='w-full rounded-lg border px-4 py-2'
                placeholder='A quick video meeting'
                value={createForm.description}
                onChange={e =>
                  setCreateForm(f => ({ ...f, description: e.target.value }))
                }
              />
            </div>
            <div>
              <label className='mb-1 block text-sm font-medium'>Duration</label>
              <input
                type='number'
                className='w-full rounded-lg border px-4 py-2'
                placeholder='15'
                value={createForm.duration}
                onChange={e =>
                  setCreateForm(f => ({ ...f, duration: e.target.value }))
                }
              />
            </div>
            <div className='mt-4 flex justify-end gap-2'>
              <Button
                variant='clear'
                size='primary'
                className='px-4 py-1.5'
                onClick={() => {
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
                disabled={creating}
              >
                Cancel
              </Button>
              <Button
                variant='primary'
                size='primary'
                className='px-4 py-1.5'
                onClick={handleCreate}
                disabled={creating || !createForm.title.trim()}
              >
                Continue
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
