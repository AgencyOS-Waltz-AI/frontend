'use client'

import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

import { useCRM } from '@/context/crm-context/CRMContext'
// import { AddFieldModal } from './AddFieldModal'
import ModalCreateCustomField from './modals/ModalSimpleCreateCustomField'
import { ActionButtons } from './CrmActionsButton'
import { CustomFieldsSection } from './CustomFieldsSection'
import { TagsSection } from './TagsSection'
import { CustomFieldsList } from './CustomFieldsList'
import { X } from 'lucide-react'
import { AddTagModal } from './AddTagModal'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'
import { checkExistingLead } from '@/lib/crm-services'
import {
  ICustomField,
  useCustomFields
} from '@/hooks/business-logic-hooks/useCustomFields'
import {
  AddCustomFieldModal,
  CustomFieldCustomType
} from './AddCustomFieldModal'
import { CustomField } from '@/context/crm-context/types'
import { MainLoader } from '../ui/loading_'
import { useLeads } from '@/hooks/business-logic-hooks/useLeads'

interface AddContactFormData {
  email: string
  firstName: string
  lastName: string
  phoneNumber: string
  companyName: string
  zip: string
  country: string
  state: string
  city: string
  streetAddress: string
  areaCode: string

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any
}

interface AddContactPageProps {
  onSubmit: (data: AddContactFormData) => Promise<void>
  onCancel: () => void
  initialData?: AddContactFormData
  isEdit?: boolean
  customFields?: CustomField[]
}

export function AddContactPage({
  onSubmit,
  onCancel,
  initialData,
  isEdit,
  customFields

}: AddContactPageProps) {
  const { crmState, crmDispatch } = useCRM()
  const [agencyUserId, setAgencyUserId] = useState<string>('')
  const [addingContact, setAddingContact] = useState<boolean>(false)
  const [selectedCustomFields, setSelectedCustomFields] = useState<
    ICustomField[]
  >([])
  const [addCustomFieldModal, setAddCustomFieldModal] = useState<boolean>(false)
  const [initialLoad, setInitialLoad] = useState<boolean>(true)
  const { refetchCustomFields } = useCustomFields()
  const { isLoading } = useLeads()

  const customFieldsFromEdit =  initialData?.customFields

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
    reset
  } = useForm<AddContactFormData>()

  useEffect(() => {

    const fetchAgencyUser = async () => {
      const agencyUser = getAgencyUserData()
      if (agencyUser) {
        setAgencyUserId(agencyUser?.id)
      }
    }
    fetchAgencyUser()
  }, [])

  useEffect(() => {
    if (initialData && isEdit) {
      reset(initialData)
    }
  }, [initialData, isEdit, reset])

  const handleAddField = () => {
    crmDispatch({ type: 'SET_IS_ADDING_FIELD', payload: true })
  }

  const checkEmail = async (email: string) => {
    if (email) {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
      if (!emailRegex.test(email)) {
        setError('email', {
          type: 'manual',
          message: 'Invalid email format. Please enter a valid email address.'
        })
        return true
      } else {
        const existingLead = await checkExistingLead(email, agencyUserId)
        if (existingLead) {
          setError('email', {
            type: 'manual',
            message:
              'Email already exists. Please check existing leads or use a different email address.'
          })
          return true
        } else {
          clearErrors('email')
          return false
        }
      }
    }
    return false
  }

  const handleFormSubmit = async (data: AddContactFormData) => {
    setAddingContact(true)
    try {
      // Only check email if we're not in edit mode
      if (!isEdit) {
        const emailAlreadyExists = await checkEmail(data.email)
        if (emailAlreadyExists) {
          setAddingContact(false)
          return
        }
      }

      const areaCode = data?.areaCode?.startsWith('+')
        ? data.areaCode
        : `+${data.areaCode}`
      const formDataWithTags = {
        ...data,
        phoneNumber: `${areaCode}-${data.phoneNumber}`,
        tags: crmState.selectedTags,
        fields: crmState.custom_fields
      }

      await onSubmit(formDataWithTags)
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setAddingContact(false)
    }
  }

  useEffect(() => {
    if (!isLoading) {
      setInitialLoad(false)
    }
  }, [isLoading])

  if (initialLoad || isLoading) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <MainLoader />
      </div>
    )
  }

  return (
    <div className='p-6'>
      <div className='mb-6 flex items-center gap-2'>
        <div
          onClick={onCancel}
          className='cursor-pointer text-sm text-[#5C6167]'
        >
          CRM
        </div>
        <span className='text-gray-500'>|</span>
        <span className='text-[#FE6434]'>
          {isEdit ? 'Edit contact' : 'Add a new contact'}
        </span>
      </div>

      <h1 className='mb-6 text-[24px] font-semibold leading-[120%] tracking-[-0.02em]'>
        {isEdit ? 'Edit contact' : 'Add a new contact'}
      </h1>

      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className='max-w-2xl space-y-6'
      >
        <div className='grid grid-cols-1 gap-4'>
          <div>
            <label className='text-[#1D2126]-500 mb-2 block text-sm font-medium'>
              Email Address <span className='text-red-500'>*</span>
            </label>
            <input
              {...register('email', {
                required: 'Email is required',
                onBlur: e => checkEmail(e.target.value)
              })}
              className='placeholder:text-[#9BA2AB]-400 w-full rounded-lg border border-[#D3D6DA] p-3 text-[14px] focus:border-[#FE6434] focus:outline-none focus:ring-1 focus:ring-[#FE6434]'
              placeholder='example@example.com'
            />
            {errors.email && (
              <span className='mt-1 text-sm text-red-500'>
                {errors.email.message}
              </span>
            )}
          </div>

          <div>
            <label className='text-[#1D2126]-500 mb-2 block text-sm font-medium'>
              First Name <span className='text-red-500'>*</span>
            </label>
            <input
              {...register('firstName', {
                required: 'First name is required'
              })}
              className='w-full rounded-lg border border-[#D3D6DA] p-3 text-[14px] placeholder:text-gray-400 focus:border-[#FE6434] focus:outline-none focus:ring-1 focus:ring-[#FE6434]'
              placeholder='John'
            />
            {errors.firstName && (
              <span className='mt-1 text-sm text-red-500'>
                {errors.firstName.message}
              </span>
            )}
          </div>

          <div>
            <label className='text-[#1D2126]-500 mb-2 block text-sm font-medium'>
              Last name <span className='text-red-500'>*</span>
            </label>
            <input
              {...register('lastName', {
                required: 'Last name is required'
              })}
              className='w-full rounded-lg border border-[#D3D6DA] p-3 text-[14px] placeholder:text-gray-400 focus:border-[#FE6434] focus:outline-none focus:ring-1 focus:ring-[#FE6434]'
              placeholder='Doe'
            />
            {errors.lastName && (
              <span className='mt-1 text-sm text-red-500'>
                {errors.lastName.message}
              </span>
            )}
          </div>

          <div>
            <label className='text-[#1D2126]-500 mb-2 block text-sm font-medium'>
              Phone Number <span className='text-red-500'>*</span>
            </label>
            <div className='flex overflow-hidden rounded-lg border border-[#D3D6DA]'>
              {/* <div className='flex w-[72px] items-center justify-center border-r border-[#D3D6DA] bg-white p-3 text-[15px]'>
                +1
              </div> */}
              <input
                type='text'
                {...register('areaCode', {
                  pattern: /^\+?\d{1,3}$/,
                  required: 'Area code is required'
                })}
                className='w-[72px] flex-1 items-center justify-center border-r border-[#D3D6DA] bg-white p-3 text-[14px] outline-none focus:border-[#FE6434] focus:outline-none focus:ring-1 focus:ring-[#FE6434]'
                defaultValue='+1'
                placeholder='+1'
              />
              <input
                {...register('phoneNumber', {
                  pattern: {
                    value: /^\d{5,15}$/,
                    message: 'Please enter a valid  phone number'
                  },
                  required: 'Phone number is required'
                })}
                className='w-full p-3 text-[14px] placeholder:text-gray-400 focus:outline-none'
                placeholder='(123) 456-7890'
              />
            </div>
            <div>
              {errors.areaCode && (
                <span className='mr-5 mt-1 text-sm text-red-500'>
                  {errors.areaCode.message}
                </span>
              )}
              {errors.phoneNumber && (
                <span className='mt-1 text-sm text-red-500'>
                  {errors.phoneNumber.message}
                </span>
              )}
            </div>
          </div>

          <div>
            <label className='text-[#1D2126]-500 mb-2 block text-sm font-medium'>
              Company Name <span className='text-red-500'>*</span>
            </label>
            <input
              {...register('companyName', {
                required: 'Company name is required'
              })}
              className='w-full rounded-lg border border-[#D3D6DA] p-3 text-[14px] placeholder:text-gray-400 focus:border-[#FE6434] focus:outline-none focus:ring-1 focus:ring-[#FE6434]'
              placeholder='Acme Corporation'
            />
            {errors.companyName && (
              <span className='mt-1 text-sm text-red-500'>
                {errors.companyName.message}
              </span>
            )}
          </div>

          {/* Address section */}
          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='text-[#1D2126]-500 mb-2 block text-sm font-medium'>
                Zip
              </label>
              <input
                {...register('zip')}
                className='w-full rounded-lg border border-[#D3D6DA] p-3 text-[14px] placeholder:text-gray-400 focus:border-[#FE6434] focus:outline-none focus:ring-1 focus:ring-[#FE6434]'
                placeholder='12345'
              />
            </div>

            <div>
              <label className='text-[#1D2126]-500 mb-2 block text-sm font-medium'>
                Country
              </label>
              <input
                {...register('country')}
                className='w-full rounded-lg border border-[#D3D6DA] p-3 text-[14px] placeholder:text-gray-400 focus:border-[#FE6434] focus:outline-none focus:ring-1 focus:ring-[#FE6434]'
                placeholder='United States'
              />
            </div>

            <div>
              <label className='text-[#1D2126]-500 mb-2 block text-sm font-medium'>
                State
              </label>
              <input
                {...register('state')}
                className='w-full rounded-lg border border-[#D3D6DA] p-3 text-[14px] placeholder:text-gray-400 focus:border-[#FE6434] focus:outline-none focus:ring-1 focus:ring-[#FE6434]'
                placeholder='New York'
              />
            </div>

            <div>
              <label className='text-[#1D2126]-500 mb-2 block text-sm font-medium'>
                City
              </label>
              <input
                {...register('city')}
                className='w-full rounded-lg border border-[#D3D6DA] p-3 text-[14px] placeholder:text-gray-400 focus:border-[#FE6434] focus:outline-none focus:ring-1 focus:ring-[#FE6434]'
                placeholder='New York City'
              />
            </div>

            <div className='col-span-2'>
              <label className='text-[#1D2126]-500 mb-2 block text-sm font-medium'>
                Street Address
              </label>
              <input
                {...register('streetAddress')}
                className='w-full rounded-lg border border-[#D3D6DA] p-3 text-[14px] placeholder:text-gray-400 focus:border-[#FE6434] focus:outline-none focus:ring-1 focus:ring-[#FE6434]'
                placeholder='123 Main St'
              />
            </div>
          </div>
        </div>

        {/* Tags and Custom Fields section */}
        <TagsSection />
        <div className='flex flex-wrap gap-x-3 gap-y-3'>
          {crmState?.selectedTags?.map((item, index) => (
            <button
              key={index}
              type='button'
              className='flex items-center space-x-2 rounded-xl bg-[#EAF0FF] px-3 py-1 text-sm text-blue-600 hover:text-blue-700'
            >
              <div>{item.name}</div>
              <X
                onClick={() => {
                  crmDispatch({
                    type: 'SET_SELECTED_TAGS',
                    payload: {
                      selectedTags: crmState?.selectedTags.filter(
                        tag => tag.name != item.name
                      )
                    }
                  })
                }}
                className='h-3 w-3'
              />
            </button>
          ))}
        </div>
      
        <CustomFieldsSection />
        {addCustomFieldModal && !isEdit &&
          crmState.custom_fields.filter(
            (field: CustomField) => field.createdMethod === 'Custom'
          ).length > 0 && (
            <CustomFieldsList
              selectedCustomFields={selectedCustomFields}
              setSelectedCustomFields={setSelectedCustomFields}
              register={register}
              errors={errors}
            />
          )}


          {/* 2nd table when isEdit is true  */}
          {!!isEdit && customFields &&
          customFields.filter(
            (field: CustomField) => field.createdMethod === 'Custom'
          ).length > 0 && (
            <CustomFieldsList
              selectedCustomFields={selectedCustomFields}
              setSelectedCustomFields={setSelectedCustomFields}
              register={register}
              errors={errors}
            />
          )}

        <ActionButtons
          onCancel={onCancel}
          submitText={isEdit ? 'Save Changes' : 'Add Contact'}
          addingContact={addingContact}
        />
      </form>
   
      {crmState.isAddingField && (
        <ModalCreateCustomField
          onClose={() =>
            crmDispatch({ type: 'SET_IS_ADDING_FIELD', payload: false })
          }
          onCreated={async () => {
            console.log('Starting refetch...')
            try {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const response: any = await refetchCustomFields() // eslint-disable-next-line @typescript-eslint/no-explicit-any

              console.log('response custom fields', response)
              // Update CRM context with the new field
              if (response?.data) {
                const newField = {
                  fieldId: response.data.id,
                  fieldType: response.data.type,
                  fieldName: response.data.name,
                  fieldLabel: response.data.name,
                  fieldPlaceholder: `Enter ${response.data.name}`,
                  description: response.data.description,
                  createdMethod: response.data.createdMethod || 'Custom',
                  isActive: response.data.isActive,
                  validation: response.data.validation || {}
                }

                crmDispatch({
                  type: 'ADD_FIELD',
                  payload: newField
                })
              }

              crmDispatch({ type: 'SET_IS_ADDING_FIELD', payload: false })
            } catch (error) {
              console.error('Error refreshing custom fields:', error)
            }
          }}
        />
      )}
      {crmState.isAddingTagModal && (
        <AddTagModal
          onClose={() =>
            crmDispatch({ type: 'SET_IS_ADDING_TAG_MODAL', payload: false })
          }
        />
      )}
      {crmState.isAddingCustomFieldModal && (
        <AddCustomFieldModal
          onClose={() =>
            crmDispatch({
              type: 'SET_IS_ADDING_CUSTOM_FIELD_MODAL',
              payload: false
            })
          }
          selectedCustomFields={selectedCustomFields}
          setSelectedCustomFields={setSelectedCustomFields}
          setAddCustomFieldModal={setAddCustomFieldModal}
          isEdit={isEdit ?? false}
        />
      )}
    </div>
  )
}
