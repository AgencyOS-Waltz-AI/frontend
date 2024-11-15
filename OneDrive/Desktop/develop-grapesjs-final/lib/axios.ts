import axios from 'axios'

const api = axios.create({
  baseURL: 'https://1nwvr41p5g.execute-api.us-east-1.amazonaws.com/prod',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const publishSite = async (
  projectData: Record<string, unknown>,
  subdomain: string
): Promise<{ url: string }> => {
  try {
    const response = await api.post('/publish-template', {
      projectData,
      subdomain: subdomain.trim()
    })

    if (!response.data) {
      throw new Error('No response from publish endpoint')
    }

    return response.data
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

export const previewSite = async (
  projectData: Record<string, unknown>,
  subdomain: string
): Promise<{ url: string }> => {
  try {
    const response = await api.post('/preview-template', {
      projectData,
      subdomain: subdomain.trim()
    })

    if (!response.data) {
      throw new Error('No response from preview endpoint')
    }

    return response.data
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

export default api
