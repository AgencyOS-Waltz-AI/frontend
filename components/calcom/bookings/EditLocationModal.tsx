import { LOCATION_GROUPED_OPTIONS as STATIC_LOCATION_GROUPED_OPTIONS } from '@/components/calcom/event-types/constants'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Label from '@/components/ui/Label'
import BasePhoneInput from '@/components/ui/PhoneInput'
import { isValidPhoneNumber } from 'libphonenumber-js'
import { Check, ChevronDown, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { IEditLocationModalProps } from '../types/booking'
import { IConferencingIntegration, ILocationOption } from '../types/event'
import { useCal } from '../UnifiedCalProvider'

const EditLocationModal = ({
  open,
  currentLocation,
  onClose,
  onSubmit
}: IEditLocationModalProps) => {
  const { isModalLoading, conferencingOptions, isLoadingConferencing, fetchConferencing } = useCal()
  const [selectedLocation, setSelectedLocation] = useState<string>('')
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false)
  const [address, setAddress] = useState<string>('')
  const [phone, setPhone] = useState<string>('')
  const [customLocation, setCustomLocation] = useState<string>('')
  const [phoneError, setPhoneError] = useState<string>('')
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Dynamically build location options
  const LOCATION_GROUPED_OPTIONS = useMemo(() => {
    const base = [...STATIC_LOCATION_GROUPED_OPTIONS]
    if (conferencingOptions.length > 0) {
      base.unshift({
        group: 'Conferencing',
        options: conferencingOptions
      })
    }
    return base
  }, [conferencingOptions])

  const selectedOption: IConferencingIntegration | undefined = useMemo(() => {
    for (const group of LOCATION_GROUPED_OPTIONS) {
      const option = group.options.find(opt => opt.type === selectedLocation)
      if (option) return option
    }
    return undefined
  }, [selectedLocation])

  const handleLocationSelect = useCallback(
    (loc: ILocationOption) => {
      setSelectedLocation(loc.type)
      setDropdownOpen(false)
      setAddress('')
      setPhone('')
      setCustomLocation('')
    },
    [
      setSelectedLocation,
      setDropdownOpen,
      setAddress,
      setPhone,
      setCustomLocation
    ]
  )

  const handleSubmit = async () => {
    if (!selectedLocation) return

    // Validate phone number if phone location is selected
    if (selectedLocation === 'phone') {
      if (!phone) {
        setPhoneError('Phone number is required')
        return
      }
      if (!isValidPhoneNumber(phone)) {
        setPhoneError('Invalid phone number')
        return
      }
      setPhoneError('')
    }

    let locationValue = ''
    let credentialId = null
    switch (selectedLocation) {
      case 'attendeeInPerson':
        locationValue = address
        break
      case 'phone':
        locationValue = phone
        break
      case 'somewhereElse':
        locationValue = customLocation
        break
      case 'integrations:zoom':
        locationValue = 'integrations:zoom'
        credentialId = selectedOption?.id || null
        break
      default:
        locationValue = selectedLocation
        break
    }

    try {
      const success = await onSubmit(locationValue, credentialId)
      if (success) {
        onClose()
      }
    } catch (error) {
      console.error('Error updating location:', error)
    }
  }

  useEffect(() => {
    if (open) {
      fetchConferencing()
    }
  }, [open])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (!open) {
      setSelectedLocation('')
      setAddress('')
      setPhone('')
      setCustomLocation('')
      setPhoneError('')
    }
  }, [open])

  if (!open) return null

  return (
    <div className='fixed inset-0 z-50 flex items-start justify-center bg-black/20 pt-12'>
      <div className='relative w-[480px] max-w-lg rounded-2xl bg-white p-6 shadow-xl'>
        <Button
          variant='clear'
          size='icon'
          onClick={onClose}
          className='absolute right-4 top-4 text-xl text-gray-400 hover:text-gray-600'
        >
          ×
        </Button>
        <div className='mb-1 text-lg font-semibold'>Edit location</div>
        <div className='mb-1 mt-4 text-xs text-gray-400'>CURRENT LOCATION</div>
        <div className='mb-4 text-base font-medium'>
          {currentLocation.includes('zoom.us') ? (
            <div className='flex items-center gap-2'>
              <span>Zoom Video</span>
              <Link
                href={currentLocation}
                target='_blank'
                rel='noopener noreferrer'
              >
                <ExternalLink className='h-4 w-4' />
              </Link>
            </div>
          ) : (
            currentLocation
          )}
        </div>
        <div className='relative mb-6' ref={dropdownRef}>
          <div
            className={`flex w-full items-center rounded-md border border-gray-300 bg-white p-3 ${isLoadingConferencing ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
            onClick={() =>
              !isLoadingConferencing && setDropdownOpen(!dropdownOpen)
            }
          >
            {isLoadingConferencing ? (
              <span className='flex items-center gap-2 text-neutral-500'>
                <div className='h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600'></div>
                Loading conferencing options...
              </span>
            ) : selectedOption ? (
              <span className='flex items-center'>
                {selectedOption.icon}
                {selectedOption.text}
              </span>
            ) : (
              <span className='text-neutral-500'>Select a location</span>
            )}
            <ChevronDown className='ml-auto h-4 w-4' />
          </div>
          {dropdownOpen && (
            <div className='absolute z-10 mt-1 max-h-[300px] w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg'>
              {isLoadingConferencing && (
                <div className='px-3 py-4 text-center text-sm text-gray-500'>
                  <div className='flex items-center justify-center gap-2'>
                    <div className='h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600'></div>
                    Loading conferencing options...
                  </div>
                </div>
              )}
              {!isLoadingConferencing &&
                LOCATION_GROUPED_OPTIONS.map(group => (
                  <div key={group.group}>
                    <div className='px-3 pb-1 pt-3 text-xs font-semibold uppercase text-gray-500'>
                      {group.group}
                    </div>
                    {group.options.map(option => (
                      <div
                        key={option.type}
                        className={`flex cursor-pointer items-center gap-2 p-3 hover:bg-[#EAF0FF] ${selectedLocation === option.type ? 'bg-[#EAF0FF]' : ''}`}
                        onClick={() => handleLocationSelect(option)}
                      >
                        {option.icon}
                        <span
                          className={
                            selectedLocation === option.type
                              ? 'text-[#2E6CFF]'
                              : ''
                          }
                        >
                          {option.text}
                        </span>
                        {selectedLocation === option.type && (
                          <Check className='ml-auto h-4 w-4 text-[#2E6CFF]' />
                        )}
                      </div>
                    ))}
                  </div>
                ))}
            </div>
          )}
        </div>
        {/* Conditional fields */}
        {selectedLocation === 'attendeeInPerson' && (
          <div className='mb-4'>
            <Label text='Address' className='mb-1 block' />
            <Input
              name='address'
              id='address'
              type='text'
              value={address}
              onChange={value => setAddress(value)}
              className='w-full rounded border px-3 py-2 text-base'
              placeholder='Enter address'
            />
          </div>
        )}
        {selectedLocation === 'phone' && (
          <div className='mb-4'>
            <Label text='Phone Number' className='mb-1 block' />
            <BasePhoneInput
              name='phone'
              id='phone'
              value={phone || ''}
              onChange={value => setPhone(value)}
              placeholder='Enter phone number'
              error={phoneError}
            />
          </div>
        )}
        {selectedLocation === 'somewhereElse' && (
          <div className='mb-4'>
            <Label text='Location' className='mb-1 block' />
            <Input
              name='customLocation'
              id='customLocation'
              type='text'
              value={customLocation}
              onChange={value => setCustomLocation(value)}
              className='w-full rounded border px-3 py-2 text-base'
              placeholder='Any location'
            />
          </div>
        )}
        <div className='mt-6 flex items-center justify-end gap-4'>
          <Button
            type='button'
            variant='clear'
            className='font-medium'
            onClick={onClose}
            disabled={isModalLoading}
          >
            Cancel
          </Button>
          <Button
            type='button'
            className='rounded-full bg-orange-500 px-6 py-2 font-semibold text-white hover:bg-orange-500'
            onClick={handleSubmit}
            disabled={
              !selectedLocation ||
              (selectedLocation === 'attendeeInPerson' && !address) ||
              (selectedLocation === 'phone' && !phone) ||
              (selectedLocation === 'somewhereElse' && !customLocation) ||
              isModalLoading
            }
          >
            Update
          </Button>
        </div>
      </div>
    </div>
  )
}

export default EditLocationModal
