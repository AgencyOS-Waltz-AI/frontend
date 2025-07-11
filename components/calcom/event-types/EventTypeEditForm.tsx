import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import FormTextArea from '@/components/ui/Forms/FormTextArea'
import Label from '@/components/ui/Label'
import { Check, ChevronDown, XCircle } from 'lucide-react'
import Link from 'next/link'
import React, { useCallback, useEffect, useRef, useState, useMemo } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { IEventTypeFormData, ILocationOption } from '../types/event'
import { useCal } from '../UnifiedCalProvider'
import { processSlug } from '../utils/slugUtils'
import { LOCATION_GROUPED_OPTIONS } from './constants'
import FormError from '@/components/ui/Forms/FormError'

export default function EventTypeEditForm({
  form
}: {
  form: UseFormReturn<IEventTypeFormData>
}) {
  const {
    register,
    setValue,
    watch,
    formState: { errors }
  } = form
  const formValues = watch()
  const { sanitizeUserName } = useCal()

  // --- MULTI LOCATION STATE ---
  const initialLocations = useMemo(
    () =>
      Array.isArray(formValues.locations) && formValues.locations.length > 0
        ? formValues.locations.map(loc => ({
            type: loc.type || '',
            value: loc.type || '',
            integration: loc.integration || ''
          }))
        : [{ type: '', value: '', integration: '' }],
    [formValues.locations]
  )
  const [locations, setLocations] =
    useState<ILocationOption[]>(initialLocations)
  const [dropdownOpenIndex, setDropdownOpenIndex] = useState<number | null>(
    null
  )
  const [error, setError] = useState<string | null>(null)
  const [slugError, setSlugError] = useState<string | null>(null)

  const dropdownRefs = useRef<(HTMLDivElement | null)[]>([])

  const handleEventUrlChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value
      const prefix = `${window.location.origin}/cal/${sanitizeUserName}/`
      if (value.startsWith(prefix)) {
        const rawSlug = value.slice(prefix.length)
        const slugResult = processSlug(rawSlug)
        setSlugError(slugResult.error)
        setValue('slug', slugResult.processedSlug)

        const newValue = prefix + slugResult.processedSlug
        if (newValue !== value) {
          setTimeout(() => {
            e.target.value = newValue
          }, 0)
        }
      }
    },
    [sanitizeUserName, setValue]
  )

  const handleLocationSelect = useCallback(
    (idx: number, loc: ILocationOption) => {
      const newLocations = locations.map((opt, i) =>
        i === idx
          ? {
              ...opt,
              value: loc.type,
              type: loc.type,
              integration: loc.integration
            }
          : opt
      )
      setLocations(newLocations)
      setValue('locations', newLocations)
      setDropdownOpenIndex(null)
      setError(null)
    },
    [locations, setValue]
  )

  const handleCustomLocationChange = useCallback(
    (idx: number, value: string) => {
      const newLocations = locations.map((loc, i) =>
        i === idx ? { ...loc, value: value } : loc
      )
      setLocations(newLocations)
      setValue('locations', newLocations)
    },
    [locations, setValue]
  )

  const handleAddressChange = useCallback(
    (idx: number, value: string) => {
      const newLocations = locations.map((loc, i) =>
        i === idx ? { ...loc, integration: value } : loc
      )
      setLocations(newLocations)
      setValue('locations', newLocations)
    },
    [locations, setValue]
  )

  const addLocationField = useCallback(() => {
    // Check if there's any empty location
    if (locations.some(loc => !loc.type)) {
      setError('Please select a location type for all added locations')
      setTimeout(() => setError(null), 3000)
      return
    }
    const newLocations = [
      ...locations,
      { value: '', type: '', integration: '' }
    ]
    setLocations(newLocations)
    setValue('locations', newLocations)
  }, [locations, setValue])

  const removeLocationField = useCallback(
    (idx: number) => {
      const newLocations =
        locations.length === 1
          ? locations
          : locations.filter((_, i) => i !== idx)
      setLocations(newLocations)
      setValue('locations', newLocations)
    },
    [locations, setValue]
  )

  // Update local locations state when form values change
  useEffect(() => {
    if (formValues.locations && Array.isArray(formValues.locations)) {
      const newLocations =
        formValues.locations.length > 0
          ? formValues.locations.map(loc => ({
              type: loc.type || '',
              value: loc.type || '',
              integration: loc.integration || ''
            }))
          : [{ type: '', value: '', integration: '' }]
      setLocations(newLocations)
    }
  }, [formValues.locations])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      dropdownRefs.current.forEach((ref, idx) => {
        if (ref && !ref.contains(event.target as Node)) {
          if (dropdownOpenIndex === idx) setDropdownOpenIndex(null)
        }
      })
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [dropdownOpenIndex])

  return (
    <div className='flex flex-1 flex-col bg-white p-5'>
      <form id='event-edit-form'>
        {/* Title, Description, URL, Translate Toggle Section */}
        <div className='mb-6 rounded-lg border border-gray-200 bg-white p-6 [&_label]:text-[#1D2126]'>
          <div className='mb-6'>
            <FormInput
              id='event-title'
              label='Title'
              type='text'
              placeholder='Event title'
              className='w-full rounded-[8px] p-[8px_16px]'
              error={errors.title?.message}
              {...register('title', {
                required: true,
                validate: value =>
                  value.trim().length > 0 || 'Title is required'
              })}
            />
          </div>
          <div className='mb-6'>
            <FormTextArea
              id='event-description'
              label='Description'
              placeholder='A quick video meeting.'
              className='w-full'
              {...register('description')}
            />
          </div>
          <div className='mb-6'>
            <Label
              htmlFor='event-url'
              className='mb-1 block text-sm font-medium text-gray-900'
              text='URL'
            />
            <input
              id='event-url'
              type='text'
              className='w-full rounded-lg border px-4 py-2'
              placeholder={`${window.location.origin}/your-event-name`}
              value={`${window.location.origin}/cal/${sanitizeUserName}/${formValues.slug || ''}`}
              onChange={handleEventUrlChange}
            />
            {slugError && (
              <FormError wrapperClassName='mt-2' text={slugError || ''} />
            )}
          </div>
          {/* <div className='flex items-center gap-2'>
            <Switch
              id='translate'
              checked={autoTranslateDescriptionEnabled}
              onCheckedChange={setAutoTranslateDescriptionEnabled}
            />
            <Label
              htmlFor='translate'
              className='text-sm text-gray-600'
              text="Translate title/description to the visitor's browser language
              using AI"
            />
          </div> */}
        </div>
        {/* Duration Section */}
        <div className='mb-6 rounded-lg border border-gray-200 bg-white p-6 [&_label]:text-[#1D2126]'>
          <Label
            htmlFor='event-duration'
            className='mb-1 block text-sm font-medium text-gray-900'
            text='Duration'
          />
          <FormInput
            id='event-duration'
            type='number'
            placeholder='15'
            className='w-full'
            min={1}
            {...register('length')}
            error={errors.length?.message}
          />
          {/* <div className='flex items-center gap-2'>
            <Switch
              id='allow-duration-select'
              checked={allowDurationSelect}
              onCheckedChange={setAllowDurationSelect}
            />
            <Label
              htmlFor='allow-duration-select'
              className='text-sm text-gray-600'
              text='Allow booker to select duration'
            />
          </div> */}
        </div>
        {/* Location Section */}
        <div className='mb-6 rounded-lg border border-gray-200 bg-white p-6 [&_label]:text-[#1D2126]'>
          <Label
            htmlFor='event-location'
            className='mb-1 block text-sm font-medium text-gray-900'
            text='Location'
          />
          {locations.map((loc, idx) => (
            <div key={idx} className='mb-4'>
              <div
                className='relative'
                ref={el => {
                  dropdownRefs.current[idx] = el
                  return undefined
                }}
              >
                <div
                  className='flex w-full items-center rounded-md border border-gray-300 bg-white p-3'
                  role='button'
                  tabIndex={0}
                  onClick={() =>
                    setDropdownOpenIndex(dropdownOpenIndex === idx ? null : idx)
                  }
                >
                  {(() => {
                    let found
                    for (const group of LOCATION_GROUPED_OPTIONS) {
                      found = group.options.find(opt => opt.type === loc.type)
                      if (found) break
                    }
                    return found ? (
                      <span className='flex items-center'>
                        {found.icon}
                        {found.text}
                      </span>
                    ) : (
                      <span className='text-neutral-500'>
                        Select a location
                      </span>
                    )
                  })()}
                  <ChevronDown className='ml-auto h-4 w-4' />
                </div>
                {dropdownOpenIndex === idx && (
                  <div className='absolute z-10 mt-1 max-h-[300px] w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg'>
                    {LOCATION_GROUPED_OPTIONS.map(group => (
                      <div key={group.group}>
                        <div className='px-3 pb-1 pt-3 text-xs font-semibold uppercase text-gray-500'>
                          {group.group}
                        </div>
                        {group.options
                          .filter(
                            option =>
                              // Only show options that aren't already selected in other locations
                              !locations.some(
                                (l, i) => i !== idx && l.type === option.type
                              )
                          )
                          .map(option => (
                            <div
                              key={option.type}
                              className={`flex cursor-pointer items-center gap-2 p-3 hover:bg-[#EAF0FF] ${loc.type === option.type ? 'bg-[#EAF0FF]' : ''}`}
                              onClick={() => handleLocationSelect(idx, option)}
                            >
                              {option.icon}
                              <span
                                className={
                                  loc.type === option.type
                                    ? 'text-[#2E6CFF]'
                                    : ''
                                }
                              >
                                {option.text}
                              </span>
                              {loc.type === option.type && (
                                <Check className='ml-auto h-4 w-4 text-[#2E6CFF]' />
                              )}
                            </div>
                          ))}
                      </div>
                    ))}
                  </div>
                )}
                {locations.length > 1 && (
                  <Button
                    variant='clear'
                    size='icon'
                    type='button'
                    className='absolute right-6 top-1'
                    onClick={() => removeLocationField(idx)}
                  >
                    <XCircle className='h-5 w-5 text-gray-300 hover:text-red-400' />
                  </Button>
                )}
              </div>
              {/* Custom Location Input */}
              {loc.value === 'custom' && (
                <div className='mt-4'>
                  <FormInput
                    id={`custom-location-${idx}`}
                    label='Custom Location'
                    type='text'
                    placeholder='Enter custom location'
                    className='w-full'
                    // @ts-expect-error FormInput does not accept value/onChange by default, but needed for controlled input
                    value={loc.customLocation || ''}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      handleCustomLocationChange(idx, e.target.value)
                    }
                  />
                </div>
              )}
              {/* In-person Address Input */}
              {(loc.value === 'attendee_address' ||
                loc.value === 'organizer_address') && (
                <div className='mt-4'>
                  <FormTextArea
                    id={`address-${idx}`}
                    label='Address'
                    placeholder='Enter the meeting location address'
                    className='w-full'
                    value={loc.address || ''}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                      handleAddressChange(idx, e.target.value)
                    }
                  />
                </div>
              )}
            </div>
          ))}
          <div
            role='button'
            tabIndex={0}
            className='mb-2 mt-2 flex items-center text-base font-medium text-gray-500'
            onClick={addLocationField}
          >
            <span className='mr-2 text-xl'>+</span> Add a location
          </div>
          {error && (
            <div
              className='relative mb-2 mt-2 flex items-center rounded border border-orange-200 bg-orange-100 px-4 py-3 text-orange-800'
              role='alert'
            >
              <span className='mr-2'>
                <XCircle className='h-5 w-5' />
              </span>
              <span>{error}</span>
            </div>
          )}
          <p className='mt-2 text-sm text-gray-400'>
            Can&apos;t find the right conferencing app? Visit our{' '}
            <Link href='/cal/connections' className='text-blue-500 underline'>
              App Store
            </Link>
            .
          </p>
        </div>
      </form>
    </div>
  )
}
