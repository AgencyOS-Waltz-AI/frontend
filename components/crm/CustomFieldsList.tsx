import {
  AddFieldFormData,
  CustomField,
  FieldType
} from '@/context/crm-context/types'
import { useCRM } from '@/context/crm-context/CRMContext'
import { UseFormRegister, FieldErrors } from 'react-hook-form'
import Image from 'next/image'
import { useState } from 'react'
import Button from '../ui/Button'
import Modal from '../shared/Modal'
import { deleteCustomFields } from '@/lib/crm-services'
import { useToast } from '../ui/use-toast'
import ModalUpdateCustomField from './modals/ModalUpdateCustomField'
import {
  ICustomField,
  useCustomFields
} from '@/hooks/business-logic-hooks/useCustomFields'
import { CustomFieldCustomType as CustomFieldModalType } from './AddCustomFieldModal'

interface CustomFieldsListProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register?: UseFormRegister<any>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  errors?: FieldErrors<any>
  selectedCustomFields: ICustomField[]
  setSelectedCustomFields: (fields: ICustomField[]) => void
}

export function CustomFieldsList({
  register,
  errors,
  selectedCustomFields,
  setSelectedCustomFields
}: CustomFieldsListProps) {
  const { crmState, crmDispatch } = useCRM()
  const { toast } = useToast()
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [fieldToDelete, setFieldToDelete] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [fieldToEdit, setFieldToEdit] = useState<AddFieldFormData | null>(null)
  const { customFields, refetchCustomFields } = useCustomFields()
  const [fieldId, setFieldId] = useState<string | null>(null)

  // console.log('Current custom fields in CRM state:', crmState.custom_fields)

  // const handleEdit = (field: AddFieldFormData) => {
  //   setFieldToEdit(field)
  //   setEditModalOpen(true)
  // }

  const handleDelete = (fieldId: string) => {
    setFieldId(fieldId)
    setFieldToDelete(fieldId)
    setDeleteModalOpen(true)
  }

  // const confirmDelete = async () => {
  //   if (!fieldToDelete) return;

  //   try {
  //     setIsDeleting(true)
  //     await deleteCustomFields(fieldToDelete)
  //     await refetchCustomFields() // Add this line to refetch after deletion
  //     toast({
  //       title: "Success",
  //       description: "Custom field deleted successfully",
  //       variant: "default",
  //     })
  //     setDeleteModalOpen(false)
  //     setFieldToDelete(null)
  //   } catch (error) {
  //     toast({
  //       title: "Error",
  //       description: "Failed to delete custom field",
  //       variant: "destructive",
  //     })
  //   } finally {
  //     setIsDeleting(false)
  //   }
  // }
  const confirmDelete = async () => {
    if (!fieldToDelete) return

    try {
      setIsDeleting(true)
      // await deleteCustomFields(fieldToDelete)

      // Add this line to update the CRM context state
      // crmDispatch({ type: "DELETE_FIELD", payload: fieldToDelete })

      // Keep the refetch to ensure server state is in sync
      // const response = await refetchCustomFields()
      const remainingFields = crmState.custom_fields.filter(
        (field: CustomField) => field.id !== fieldId
      )
      const remainingSelectedFields = selectedCustomFields.filter(
        (field: ICustomField) => field.fieldId !== fieldId
      )
      setSelectedCustomFields(remainingSelectedFields)
      crmDispatch({
        type: 'SET_CUSTOM_FIELDS',
        payload: { custom_fields: remainingFields }
      })

      toast({
        title: 'Success',
        description: 'Custom field deleted successfully',
        variant: 'default'
      })
      setDeleteModalOpen(false)
      setFieldToDelete(null)
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete custom field',
        variant: 'destructive'
      })
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className='max-h-[400px] min-h-[100px] overflow-hidden rounded-[16px] border'>
      <div className='relative'>
        <table className='text-md w-full border-collapse overflow-hidden rounded-t-[16px] border-[1px] border-[#E3E5E8] text-sm'>
          <thead className='bg-[#F6F6F6]'>
            <tr>
              <th className='px-4 py-2 text-left'>Name</th>
              <th className='px-4 py-2 text-left'>Type</th>
              <th className='px-4 py-2'></th>
            </tr>
          </thead>
        </table>
        <div className='max-h-[350px] min-h-[50px] overflow-y-auto'>
          <table className='text-md w-full border-collapse text-sm'>
            <tbody>
              {crmState.custom_fields.map(
                (field: CustomField, index: number) => (
                  <tr key={index} className='rounded-md border-t'>
                    <td className='px-4 py-2 font-medium'>{field.name}</td>
                    <td className='px-4 py-2 text-gray-600'>{field.type}</td>
                    <td className='px-4 py-2'>
                      <div className='flex items-center justify-end gap-2'>
                        {/* <button
                        type='button'
                        onClick={() => handleEdit(field)}
                        className='rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600'
                      >
                        <Image src="/images/edit-alt.png" alt="" width={24} height={24} />
                      </button> */}
                        <button
                          type='button'
                          onClick={() => handleDelete(field.id)}
                          className='rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-red-600'
                        >
                          <Image
                            src='/images/del-btn.png'
                            alt=''
                            width={24}
                            height={24}
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
          {deleteModalOpen && (
            <Modal onClose={() => setDeleteModalOpen(false)} hideHeaderMargin>
              <div className='text-center'>
                <p className='mb-3 text-base font-semibold text-[#363636] lg:text-xl'>
                  Delete Field
                </p>
                <p className='text-sm font-medium text-[#646363]'>
                  Deleting a field is not reversible. Are you sure you want to
                  delete this field?
                </p>
              </div>
              <div className='mt-6 flex items-center justify-center gap-2'>
                <Button
                  className='hover:bg-grey-100 w-[156px] bg-white text-gray-700 outline outline-1 outline-gray-700'
                  variant='cta'
                  size='cta'
                  onClick={() => setDeleteModalOpen(false)}
                  disabled={isDeleting}
                >
                  Cancel
                </Button>
                <Button
                  className='w-[156px] bg-[#E85434] text-white hover:bg-red-600'
                  variant='cta'
                  size='cta'
                  onClick={confirmDelete}
                  disabled={isDeleting}
                >
                  {isDeleting ? 'Deleting...' : 'Delete Field'}
                </Button>
              </div>
            </Modal>
          )}

          {/* {editModalOpen && fieldToEdit && (
  <ModalUpdateCustomField
    onClose={() => {
      setEditModalOpen(false)
      setFieldToEdit(null)
    }}
    onUpdated={async () => {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const response:any = await refetchCustomFields();  
        
        if (response?.data) {
          // Map the response data to match the CRM state format
          const updatedField = {
            fieldId: response.data.id,
            fieldType: response.data.type as FieldType,
            fieldName: response.data.name,
            fieldLabel: response.data.name,
            fieldPlaceholder: `Enter ${response.data.name}`,
            description: response.data.description,
            createdMethod: response.data.createdMethod,
            isActive: response.data.isActive,
            validation: response.data.validation || {}
          };

          // Update the CRM state with the new field data
          crmDispatch({
            type: "UPDATE_FIELD",
            payload: {
              oldFieldName: fieldToEdit.fieldName,
              updatedField
            }
          });
        }
      } catch (error) {
        console.error('Error updating custom field:', error);
      }
    }}
    customFieldId={fieldToEdit.fieldId}
    initialValue={{
      name: fieldToEdit.fieldName,
      description: fieldToEdit.description || '',
      type: fieldToEdit.fieldType,
      created_method: fieldToEdit.createdMethod || 'Custom',
      isActive: fieldToEdit.isActive,
      validation: fieldToEdit.validation || {}
    }}
  />
)} */}
        </div>
      </div>
    </div>
  )
}
