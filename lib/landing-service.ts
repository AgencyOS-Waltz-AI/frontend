import { motomoCreateSite } from './matomo-service'
import apiClient from './axiosInstance'
import { handleApiError } from '@/utils/utils'

export const createlandingPage = async (
  name: string,
  landingId: string,
) => {
  try {
    // await motomoCreateSite(name)
    const response = await createNewLandingPage(
      name,
      landingId,
    )
    return response
  } catch (error) {
    throw error
  }
}

// export const generateLandingPage = async (payload: {
//   landing_page_id: string;
//   page_id: string;
//   fetch_already_generated: boolean;
//   prompt: string;
// }) => {
//   try {
//     const response = await apiClient.post('/landing/generate', payload);
//     return response;
//   } catch (error: any) {
//     console.error(error);
//     return error;
//   }
// };

export const createNewLandingPage = async (
  name:string,
  landing_page_id:string
) => {
  try {
    const response = await apiClient.post( '/landing/landing-page/create', {
      name,
      landing_page_id,
    })
    return response.data

  } catch (error) {
    handleApiError(error, 'Error creating new Landing Page.');
  }
}
export const getSingleLanding = async (
  landing_page_id:string
) => {
  try {
    console.log("single landing is called",landing_page_id)
    const response = await apiClient.get( `/landing/landing-page/${landing_page_id}`, {
      params: { landing_page_id}
    })
    return response.data

  } catch (error) {
    handleApiError(error, 'Error getting single Landing Page.');
  }
}


export const duplicateLanding = async (
  landing_page_id: string
) => {
  try {
    const response = await apiClient.post(
      `/landing/landing-page/duplicate`,
      {}, 
      {
        params: { landing_page_id }, 
        headers: {
          Accept: 'application/json',
        },
      }
    )
    return response.data

 } catch (error) {
  handleApiError(error, 'Error Creating Duplicate Landing Page');
  }
}

export const getAllLandingPages = async (
  isRequiredPagination: boolean = false,
  page_number: number = 1,
  page_size: number = 5,
  searchTitle?: string
) => {
  try {
    const response = await apiClient.get('/landing/get-all-landings', {
      params: {
        isRequiredPagination,
        page_number,
        page_size,
        ...(searchTitle && { searchTitle }) 
      }
    })
    return response?.data
  } catch (error: unknown) {
    if (typeof error === 'object' && error !== null && 'message' in error) {
      console.error((error as { message: string }).message);
      return { description: (error as { message: string }).message };
    } else {
      console.error(error);
      return { description: 'An unknown error occurred' };
    }
  }
}

export const deleteLandingPage = async (
  landing_page_id: string,
  subAccountId: string
) => {

  try {
    // const landing_page_id = 2222
    const response = await apiClient.delete(
      `/landing/landing-page/${landing_page_id}`,
      {
        params: { landing_page_id, subAccountId }
      }
    )
    return response.data

  } catch (error) {
    handleApiError(error, 'Deleting Landing Page Failed');
  }
}

export const getLandingOfUser = async (subAccountId: string) => {
  try {
    const response = await apiClient.get(`/landing/get/${subAccountId}`);
    return response.data;
  } catch (error) {
    handleApiError(error, 'Fetching Landing Page Failed');
  }
};

export const renameLanding = async (
  landingPageId: string,
  newName: string
) => {
  try {
    const response = await apiClient.put(
      `/landing/landing-page/${landingPageId}/rename`,
      {
        new_name: newName
      }
    );
    return response?.data;
    
  } catch (error) {
    handleApiError(error, 'Renaming Landing Page Failed');

  }
};

export const getLandingPageUrl = async (landingPageId: string) => {
  try {
    const response = await apiClient.get(
      `/landing/landing-page/${landingPageId}/url`
    );
    return response?.data;
  } catch (error) {
    handleApiError(error, 'Failed to fetch landing page URL');
  }
};


export const createLanding = async (subAccountId: string) => {
  try {
    const response = await apiClient.post(`/landing/create-landing?sub_account_id=${subAccountId}`);
    return response?.data;
  } catch (error) {
    handleApiError(error, 'Failed to create Landing Page');
}
}