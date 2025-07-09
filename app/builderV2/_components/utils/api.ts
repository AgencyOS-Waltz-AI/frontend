import { CustomFieldOption } from '../types';
import { getCustomFields } from '@/lib/crm-services';

/**
 * Fetches custom fields from the CRM API and formats them for use in the form plugin
 * @returns Promise containing formatted custom fields
 */
// In app/builderV2/_components/utils/api.ts
export async function fetchCustomFields(): Promise<CustomFieldOption[]> {
  const systemFields = [
    { value: 'userEmail', label: 'User Email', type: 'email' },
    { value: 'firstName', label: 'First Name', type: 'text' },
    { value: 'lastName', label: 'Last Name', type: 'text' },
    { value: 'createdAt', label: 'Created At', type: 'date' },
    { value: 'updatedAt', label: 'Updated At', type: 'date' },
    { value: 'agencyUserId', label: 'Agency User ID', type: 'text' },
    { value: 'typeOf', label: 'Type Of', type: 'text' },
    { value: 'phoneNumber', label: 'Phone Number', type: 'tel' },
    { value: 'message', label: 'Message', type: 'textarea' }
  ];
  
  try {
    const response = await getCustomFields(
      { page: 1, items_per_page: 100, sort_order: 'asc' },
      loading => {}
    );
    
    if (response?.data && Array.isArray(response.data)) {
      const formattedFields = response.data.map(field => ({
        value: field.name,
        label: field.name,
        type: field.type
      }));
      
      return [...formattedFields, ...systemFields];
    }
    
    return systemFields;
  } catch (error) {
    console.error('Error fetching custom fields:', error);
    return systemFields;
  }
}