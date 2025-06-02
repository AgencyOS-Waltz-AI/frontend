import apiClient from './axiosInstance'
import { handleApiError } from '@/utils/utils';

interface UpdateUserPayload {
  stripeCustomerId?: string;
  firstName?: string;
  lastName?: string;
  avatarUrl?: string| null;
  companyName?: string;
  industry?: string;
  numOfEmployees?: string;
}

export const getUserUsage = async () => {
  try {
    const response = await apiClient.get('/credit/my-usage')
    return response.data
  } catch (error) {
    console.error('Error fetching user usage:', error)
    return null
  }
}

export const getUserByEmail = async (email: string) => {
  try {
    const response = await apiClient.get(`/user/get-by-email/${email}`)
    return response.data
    
  } catch (error) {
    handleApiError(error, 'Error during checkInvitation');
  }
}

export const updateUserInfo = async (data: UpdateUserPayload) => {
  try {
    const response = await apiClient.put('/user/update', data);
    return response.data;
  } catch (error) {
    handleApiError(error, 'Failed to update user info');
    }
  }


  // eslint-disable-next-line @typescript-eslint/no-explicit-any
export const linkUserProvider = async (provider:any) => {
  try {
    const response = await apiClient.post('/user/link-user-provider', provider);
    return response;
  } catch (error) {
    handleApiError(error, 'Failed to link user provider');
}
}

export interface UserIdentity {
  id: string
  user_id: string
  identity_data?: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any
  }
  identity_id: string
  provider: string
  created_at?: string
  last_sign_in_at?: string
  updated_at?: string
}

export const unlinkUserProvider = async (identity: UserIdentity) => {
  try {
    const response = await apiClient.post('/user/unlink-user-provider', identity);
    return { success: true, data: response.data };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error('Error unlinking user provider:', error);
    const message =
      error.response?.data?.detail?.replace(/401:|500:|404:/g, '') ||
      error.response?.data?.message ||
      'Failed to unlink user provider';

    return { success: false, unlinkError: message };
  }
};

export const deleteUser = async (email: string, reason: string) => {
  const payload = {
    data: {
      email,
      deletion_reason: reason
    }
  }

  try {
    const response = await apiClient.delete('/user/delete-user', payload);
    return response.data
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error('Error deleting user:', error);
    const message =
      error.response?.data?.detail?.replace(/401:|500:|404:/g, '') ||
      error.response?.data?.message ||
      'Failed to unlink user provider';

    return { success: false, unlinkError: message };
  }
};

export const getMedia = async (agencyId: string) => {
  try {
    const response = await apiClient.get(`/user/media/${agencyId}`);
    return response.data;
  } catch (error) {
    handleApiError(error, 'Failed to fetch media for agency');
  }
};

// export const linkUserProvider = async (provider:string) => {
//   try {
//     const response = await apiClient.put('/user/link-user-provider', provider);
//     return response.data;
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   } catch (error: any) {
//     console.error('Error Linking user provider:', error);
//     if (error.response) {
//       throw new Error(
//         error.response.data?.detail?.replace(/401:|500:|404:/g, '') ||
//         'Failed to link user provider'
//       );
//     } else if (error.request) {
//       throw new Error('No response from server');
//     } else {
//       throw new Error(error.message || 'Something went wrong');
//     }
//   }
// };