/* eslint-disable no-useless-catch */
'use server'
import { createClient } from '@/utils/supabase/client'
import axios from 'axios'
import { cookies } from 'next/headers'

const cookie = cookies().getAll()

const authToken = cookie.find(c => c.name.includes('auth-token'))

// Create axios instance with default config
const api = axios.create({
  baseURL: 'https://dev.matomo-wrapper.waltz-ai.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  }
})

const supabase = createClient()

// Request interceptor
api.interceptors.request.use(
  async config => {
    const supabaseToken = (await supabase.auth.getSession()).data.session
      ?.access_token
    if (supabaseToken) config.headers.Authorization = `Bearer ${supabaseToken}`
    else {
      const access_token = Buffer.from(
        authToken?.value.replace('base64-', '') as string,
        'base64'
      ).toString('utf-8')
      config.headers.Authorization = `Bearer ${JSON.parse(access_token)?.access_token}`
      // const user = await supabase.auth.getUser(
      //   `${JSON.parse(access_token)?.access_token}`
      // )
      // console.log('user_token: ', config.headers.Authorization, user)
    }
    // config.headers.Authorization = `Bearer eyJhbGciOiJIUzI1NiIsImtpZCI6IjNKSjk0TFBIbmg3dC9KV0ciLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL29neW5qdHBram11ZXNmaHZ6bHVrLnN1cGFiYXNlLmNvL2F1dGgvdjEiLCJzdWIiOiIwMTA3YjBiMy1lOGI1LTQyMDYtOTMwMy1iMjYwY2RhYTczM2QiLCJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoxNzMyMTMwOTg3LCJpYXQiOjE3MzIxMjczODcsImVtYWlsIjoibm90eW91cnRlc3R1c2VyQGdtYWlsLmNvbSIsInBob25lIjoiIiwiYXBwX21ldGFkYXRhIjp7InByb3ZpZGVyIjoiZW1haWwiLCJwcm92aWRlcnMiOlsiZW1haWwiXX0sInVzZXJfbWV0YWRhdGEiOnsiZW1haWwiOiJub3R5b3VydGVzdHVzZXJAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOmZhbHNlLCJwaG9uZV92ZXJpZmllZCI6ZmFsc2UsInN1YiI6IjAxMDdiMGIzLWU4YjUtNDIwNi05MzAzLWIyNjBjZGFhNzMzZCJ9LCJyb2xlIjoiYXV0aGVudGljYXRlZCIsImFhbCI6ImFhbDEiLCJhbXIiOlt7Im1ldGhvZCI6InBhc3N3b3JkIiwidGltZXN0YW1wIjoxNzMyMTI3Mzg3fV0sInNlc3Npb25faWQiOiJhN2FiYzJlOC00NzZlLTQwYjMtYmRjMC0wNWFmNjIyMDM2OGMiLCJpc19hbm9ueW1vdXMiOmZhbHNlfQ.Q_klT9ROW0EuVEF4hRHs1Q17Kx1Rmk15aOFbT_eoTKY`
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// Response interceptor
// api.interceptors.response.use(
//   response => {
//     return response
//   },
//   async error => {
//     const originalRequest = error.config

//     // Handle 403 Invalid tokens
//     if (error.status === 403 && !originalRequest._retry) {
//       originalRequest._retry = true
//       const supabase = createClient()
//       try {
//         // Attempt to refresh token
//         const {
//           data: { session }
//         } = await supabase.auth.getSession()
//         const refreshToken = session?.refresh_token
//         if (!refreshToken) {
//           throw new Error('No refresh token available')
//         }
//         const {
//           data: { session: newSession }
//         } = await supabase.auth.refreshSession({
//           refresh_token: refreshToken
//         })
//         if (newSession?.access_token) {
//           // localStorage.setItem('token', newSession.access_token)
//           api.defaults.headers.Authorization = `Bearer ${newSession?.access_token}`
//           return api(originalRequest)
//         }
//       } catch (refreshError) {
//         // // Handle refresh token failure
//         // localStorage.removeItem('token')
//         // localStorage.removeItem('refreshToken')
//         // window.location.href = '/agency/signup'
//         return Promise.reject(refreshError)
//       }
//     }

//     // Handle other errors
//     const errorMessage = error.response?.data?.message || 'An error occurred'
//     console.error('API Error:', errorMessage)
//     return Promise.reject(error)
//   }
// )

// API methods
// export const apiService = {
//   // GET request
//   get: async (url, params = {}) => {
//     try {
//       return await api.get(url, { params });
//     } catch (error) {
//       throw error;
//     }
//   },

//   // POST request
//   post: async (url, data = {}, config = {}) => {
//     try {
//       return await api.post(url, data, config);
//     } catch (error) {
//       throw error;
//     }
//   },

//   // PUT request
//   put: async (url, data = {}) => {
//     try {
//       return await api.put(url, data);
//     } catch (error) {
//       throw error;
//     }
//   },

//   // PATCH request
//   patch: async (url, data = {}) => {
//     try {
//       return await api.patch(url, data);
//     } catch (error) {
//       throw error;
//     }
//   },

//   // DELETE request
//   delete: async (url) => {
//     try {
//       return await api.delete(url);
//     } catch (error) {
//       throw error;
//     }
//   },

//   // Upload file
//   upload: async (url, file, onUploadProgress = () => {}) => {
//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       return await api.post(url, formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//         onUploadProgress: (progressEvent) => {
//           const percentCompleted = Math.round(
//             (progressEvent.loaded * 100) / progressEvent.total
//           );
//           onUploadProgress(percentCompleted);
//         },
//       });
//     } catch (error) {
//       throw error;
//     }
//   },

//   // Download file
//   download: async (url, filename) => {
//     try {
//       const response = await api.get(url, {
//         responseType: "blob",
//       });

//       const blob = new Blob([response], { type: response.type });
//       const downloadUrl = window.URL.createObjectURL(blob);
//       const link = document.createElement("a");
//       link.href = downloadUrl;
//       link.download = filename;
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
//       window.URL.revokeObjectURL(downloadUrl);

//       return response;
//     } catch (error) {
//       throw error;
//     }
//   },
// };
interface TemplatePublishBody {
  projectData: unknown // Replace with proper GrapesJS project data type if available
  subdomain: string
  siteId: string
}

interface PublishResponse {
  message: string
  url: {
    customDomain: string
    cloudfrontUrl: string
  }
  folderNumber: number
}

export const publishTemplate = async (
  body: TemplatePublishBody
): Promise<PublishResponse> => {
  const { data } = await api.post<PublishResponse>(
    '/template/publish-template',
    body
  )
  return data
}

interface TemplatePreviewBody {
  content: string
  // Add any other required properties for preview
}

export const previewTemplate = async (body: TemplatePreviewBody) => {
  try {
    const { data } = await api.post('/template/preview-template', body)
    return data
  } catch (error) {
    console.error('Preview error:', error)
    throw error
  }
}

export default api
