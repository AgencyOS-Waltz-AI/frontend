import axios, { AxiosError } from 'axios'

const api = axios.create({
  baseURL: 'https://1nwvr41p5g.execute-api.us-east-1.amazonaws.com/prod',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add request interceptor with better error handling
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('access_token')
    if (!token) {
      throw new Error('No authentication token found')
    }
    config.headers.Authorization = `Bearer ${token}`
    return config
  },
  error => {
    console.error('Request interceptor error:', error)
    return Promise.reject(error)
  }
)

// Add response interceptor with better timeout handling
api.interceptors.response.use(
  response => response,
  (error: AxiosError) => {
    if (error.code === 'ECONNABORTED') {
      console.error('Request timed out:', {
        url: error.config?.url,
        method: error.config?.method,
        timeout: error.config?.timeout
      })
      throw new Error('Request timed out. Please try again.')
    }

    // Handle specific publish/preview errors
    if (
      error.response?.status === 400 &&
      error.config?.url?.includes('publish-template')
    ) {
      throw new Error(
        'Invalid publishing request. Please check your domain name.'
      )
    }

    if (
      error.response?.status === 404 &&
      error.config?.url?.includes('preview')
    ) {
      throw new Error('Preview not available. Please publish the site first.')
    }

    console.error('API Error:', {
      status: error.response?.status,
      data: error.response?.data,
      config: error.config
    })
    return Promise.reject(error)
  }
)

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
    if (error instanceof AxiosError) {
      console.error('Publishing error:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      })
      throw new Error(error.response?.data?.message || 'Failed to publish site')
    }

    console.error('Unexpected error:', error)
    throw new Error('An unexpected error occurred while publishing')
  }
}

export const previewSite = async (domain: string): Promise<{ url: string }> => {
  try {
    const response = await api.get(`/preview/${domain.trim()}`)

    if (!response.data) {
      throw new Error('No response from preview endpoint')
    }

    return response.data
  } catch (error) {
    if (error instanceof AxiosError) {
      console.error('Preview error:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      })
      throw new Error(error.response?.data?.message || 'Failed to preview site')
    }

    console.error('Unexpected error:', error)
    throw new Error('An unexpected error occurred while previewing')
  }
}

export default api
