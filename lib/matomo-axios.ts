/* eslint-disable no-useless-catch */
import { getCurrentAccessToken } from '@/app/(main)/agency/(auth)/helper'
import axios from 'axios'
// import { cookies } from 'next/headers'

// const cookie = cookies().getAll()
// const sbAccessToken = cookie.find(c => c.name.includes('sb-access-token'))?.value || ''

// Create axios instance with default config
const api = axios.create({
  // baseURL: 'https://dev.matomo-wrapper.waltz-ai.com',
  baseURL: process.env.NEXT_PUBLIC_MATOMO_API_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  },
  withCredentials: true
})

// Request interceptor
api.interceptors.request.use(

  async config => {
    const sbAccessToken = await getCurrentAccessToken()

    if(sbAccessToken){
      config.headers.Authorization = `Bearer ${sbAccessToken}`
    }
    // const supabase = createClient()
    // const {
    //   data: { session }
    // } = await supabase.auth.getSession()

    // if (session?.access_token) {
    //   config.headers.Authorization = `Bearer ${session.access_token}`
    // } else if (authToken) {
    //   const access_token = Buffer.from(
    //     authToken.value.replace('base64-', '') as string,
    //     'base64'
    //   ).toString('utf-8')
    //   config.headers.Authorization = `Bearer ${JSON.parse(access_token)?.access_token}`
    // }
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
// interface TemplatePublishBody {
//   projectData: unknown // Replace with proper GrapesJS project data type if available
//   subdomain: string
//   siteId: string
// }

// interface PublishResponse {
//   message: string
//   url: {
//     customDomain: string
//     cloudfrontUrl: string
//   }
//   folderNumber: number
// }

// export const publishTemplate = async (
//   body: TemplatePublishBody
// ): Promise<PublishResponse> => {
//   const { data } = await api.post<PublishResponse>(
//     '/template/publish-template',
//     body
//   )
//   return data
// }

// interface TemplatePreviewBody {
//   content: string
//   // Add any other required properties for preview
// }

// export const previewTemplate = async (body: TemplatePreviewBody) => {
//   try {
//     const { data } = await api.post('/template/preview-template', body)
//     return data
//   } catch (error) {
//     console.error('Preview error:', error)
//     throw error
//   }
// }

export default api