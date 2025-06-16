import { getAxiosApiClientByUser } from './axiosInstance'

interface UpdatePageRequest {
  siteHsrId?: number
}

export const updatePage = async (
    pageId: string,
    payload: UpdatePageRequest
  ) => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.put(
        `/pages/update-by-page-id/${pageId}`,
        payload
      )
      return response.data
    } catch (error) {
        console.error("Error while updating page",JSON.stringify(error))
        throw new Error(`Error while updating page`)
    }
  }

  export const getPageDataById = async (pageId: string) => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.get(`/pages/get-page/${pageId}`);
      return response.data;
    } catch (error) {
      console.error("Error while fetching page", JSON.stringify(error));
      throw new Error(`Error while fetching page`);
    }
  };
