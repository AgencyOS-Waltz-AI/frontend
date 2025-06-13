'use client'

import React, { useState, useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import Button from '@/components/ui/Button'
import { Dialog } from '@/components/ui/dialog'
import { useCRM } from '@/context/crm-context/CRMContext'
import { Info, X } from 'lucide-react'
import { fieldModalConfig } from '@/utils/constants'
import { AddFieldFormData, FieldType } from '@/context/crm-context/types'

export function AddFieldModal() {
  const { crmState, crmDispatch } = useCRM()
  const { register, handleSubmit, control, reset } = useForm<AddFieldFormData>()

  const [activeHelpText, setActiveHelpText] = useState<string | null>(null)

  // Pre-fill form when editing
  useEffect(() => {
    if (crmState.fieldToEdit) {
      reset(crmState.fieldToEdit)
    }
  }, [crmState.fieldToEdit, reset])

  const selectedFieldType = useWatch({
    control,
    name: 'fieldType'
  })

  const getFieldConfig = (type: string) => {
    switch (type) {
      case 'text':
        return {
          name: { placeholder: 'Enter text field name (e.g., Full Name)' },
          label: { placeholder: 'Enter text label (e.g., Your Full Name)' },
          placeholder: {
            placeholder: 'Enter text placeholder (e.g., John Doe)'
          }
        }
      case 'dateTime':
        return {
          name: { placeholder: 'Enter date field name (e.g., Meeting Time)' },
          label: {
            placeholder: 'Enter date label (e.g., Select Meeting Time)'
          },
          placeholder: {
            placeholder: 'Enter date placeholder (e.g., Select Date and Time)'
          }
        }
      case 'dateRange':
        return {
          name: { placeholder: 'Enter date range name (e.g., Booking Period)' },
          label: {
            placeholder: 'Enter range label (e.g., Select Booking Period)'
          },
          placeholder: {
            placeholder:
              'Enter range placeholder (e.g., Select Start and End Date)'
          }
        }
      case 'number':
        return {
          name: { placeholder: 'Enter number field name (e.g., Age)' },
          label: { placeholder: 'Enter number label (e.g., Your Age)' },
          placeholder: { placeholder: 'Enter number placeholder (e.g., 25)' }
        }
      case 'location':
        return {
          name: {
            placeholder: 'Enter location field name (e.g., Office Address)'
          },
          label: {
            placeholder: 'Enter location label (e.g., Your Office Location)'
          },
          placeholder: {
            placeholder:
              'Enter location placeholder (e.g., Search for location)'
          }
        }
      case 'link':
        return {
          name: { placeholder: 'Enter link field name (e.g., Website)' },
          label: { placeholder: 'Enter link label (e.g., Your Website)' },
          placeholder: {
            placeholder: 'Enter link placeholder (e.g., https://example.com)'
          }
        }
      case 'image':
        return {
          name: {
            placeholder: 'Enter image field name (e.g., Profile Picture)'
          },
          label: {
            placeholder: 'Enter image label (e.g., Upload Profile Picture)'
          },
          placeholder: {
            placeholder: 'Enter image placeholder (e.g., Select an image)'
          }
        }

      default:
        return {
          name: { placeholder: 'Field Name' },
          label: { placeholder: 'Field Label' },
          placeholder: { placeholder: 'Field Placeholder' }
        }
    }
  }

  const handleClose = () => {
    crmDispatch({ type: 'SET_IS_ADDING_FIELD', payload: false })
    crmDispatch({ type: 'SET_FIELD_TO_EDIT', payload: null })
    reset()
    setActiveHelpText(null)
  }

  const onSubmit = async (data: AddFieldFormData) => {
    try {
      if (crmState.fieldToEdit) {
        // Update existing field
        crmDispatch({
          type: 'UPDATE_FIELD',
          payload: {
            oldFieldName: crmState.fieldToEdit.fieldName,
            updatedField: {
              ...data,
              fieldType: data.fieldType as FieldType
            }
          }
        })
      } else {
        // Add new field
        crmDispatch({
          type: 'ADD_FIELD',
          payload: {
            ...data,
            fieldType: data.fieldType as FieldType
          }
        })
      }
      handleClose()
    } catch (error) {
      console.error('Error handling field:', error)
    }
  }

  const renderField = (field: (typeof fieldModalConfig.fields)[0]) => {
    const fieldConfig = getFieldConfig(selectedFieldType)
    const isFieldTypeField = field.id === 'fieldType'
    const isEditMode = Boolean(crmState.fieldToEdit)
    let placeholder = field.placeholder
    if (selectedFieldType && !isFieldTypeField) {
      // Access the nested placeholder property correctly
      const configForThisField =
        fieldConfig[field.id as keyof typeof fieldConfig]
      if (configForThisField && 'placeholder' in configForThisField) {
        placeholder = configForThisField.placeholder
      }
    }

    return (
      <div key={field.id}>
        <div className='mb-2 flex items-center gap-2'>
          <label className='text-sm font-medium text-[#1D2126]'>
            {field.label}
          </label>
          <button
            type='button'
            onClick={() =>
              setActiveHelpText(activeHelpText === field.id ? null : field.id)
            }
            className='text-gray-400 hover:text-gray-600'
          >
            <Info className='h-4 w-4' />
          </button>
        </div>
        {activeHelpText === field.id && (
          <p className='mb-2 text-xs text-gray-500'>{field.helpText}</p>
        )}
        {field.type === 'select' ? (
          <div className='w-full rounded-lg border border-[#D3D6DA] px-3 text-[15px] placeholder:text-gray-400'>
            <select
              {...register(field.id as keyof AddFieldFormData, {
                required: true
              })}
              disabled={isEditMode && isFieldTypeField}
              className='h-full w-full py-3 outline-none focus:outline-none'
            >
              <option value=''>{field.placeholder}</option>
              {field.options?.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <input
            {...register(field.id as keyof AddFieldFormData, {
              required: true
            })}
            className='w-full rounded-lg border border-[#D3D6DA] p-3 text-[14px] placeholder:text-gray-400'
            placeholder={placeholder}
          />
        )}
      </div>
    )
  }

  return (
    <Dialog
      open={crmState.isAddingField}
      onOpenChange={open => {
        if (!open) handleClose()
      }}
    >
      <div className='fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50'>
        <div className='relative w-full md:max-w-lg rounded-t-lg md:rounded-lg bg-white p-6 max-h-[90vh] overflow-y-auto'>
          <div className='mb-2 flex items-center justify-between'>
            <h2 className='text-[20px] font-semibold text-gray-900'>
              {crmState.fieldToEdit ? 'Edit Field' : fieldModalConfig.title}
            </h2>
            <button
              onClick={handleClose}
              className='rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600'
            >
              <X className='h-5 w-5' />
            </button>
          </div>

          <p className='mb-6 text-[14px] leading-normal text-[#5C6167]'>
            {fieldModalConfig.description}
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
            {fieldModalConfig.fields.map(renderField)}

            <div className='flex justify-between md:justify-end pt-4'>
              <button
                type='button'
                onClick={handleClose}
                className='md:hidden rounded-lg border border-gray-300 px-4 py-2.5 text-[15px] font-medium text-gray-700 hover:bg-gray-50'
              >
                Cancel
              </button>
              <Button
                type='submit'
                variant='orange'
                className='rounded-lg bg-[#FE6434] px-6 py-2.5 text-[15px] font-medium text-white hover:bg-[#FE6434]/90'
              >
                {crmState.fieldToEdit ? 'Update' : 'Confirm'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Dialog>
  )
}
