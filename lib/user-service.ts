import apiClient from './axiosInstance'

export const getUserUsage = async () => {
  try {
    const response = await apiClient.get('/api/my-usage')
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

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.response) {
      // The request was made, and the server responded with a status code outside 2xx
      throw new Error(
        error.response.data?.detail || 'Error during checkInvitation'
      )
    } else if (error.request) {
      // The request was made, but no response was received
      throw new Error('Something went wrong.')
    } else {
      // Something else happened while making the request
      throw new Error(error.message || 'Something went wrong')
    }
  }
}
