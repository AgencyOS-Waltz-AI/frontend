import { CustomFieldOption } from '../types';
import { getCustomFields } from '@/lib/crm-services';

/**
 * Fetches custom fields from the CRM API and formats them for use in the form plugin
 * @returns Promise containing formatted custom fields
 */
export async function fetchCustomFields(): Promise<CustomFieldOption[]> {
  try {
    const response = await getCustomFields(
      {
        page: 1,
        items_per_page: 100,
        sort_order: 'asc'
      },
      loading => {} // Empty loading handler
    );
    
    if (response?.data) {
      // Format fields to the required format for the form plugin
      return response.data.map(field => ({
        value: field.name,
        label: field.name
      }));
    }
    
    return []; // Return empty array if no data
  } catch (error) {
    console.error('Error fetching custom fields:', error);
    return []; // Return empty array on error
  }
}