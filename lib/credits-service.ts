'use client'

import apiClient from './axiosInstance'


interface CreditLogsParams {
   page?: number;         // minimum 1
   limit?: number;        // minimum 1, maximum 100
   user_name?: string;
   feature?: string;
   date?: string;    // in 'YYYY-MM-DD' format
   date_to?: string;      // in 'YYYY-MM-DD' format
 }

export const getCreditsSummary = async () => {
   try{
    const response = await apiClient.get('/credit/summary', )
    return response.data
   } catch (error) {
    console.error('Error fetching credits summary:', error)
    return null
   }
}

 
 export const getCreditsLogs = async (params: CreditLogsParams = {}) => {
   try {
     const response = await apiClient.get('/credit/usage-logs', {
       params: {
         ...params,
         page: params.page && params.page >= 1 ? params.page : 1,
         limit: params.limit && params.limit >= 1 && params.limit <= 100 ? params.limit : 10,
       }
     })
     return response.data
   } catch (error) {
     console.error('Error fetching credits logs:', error)
     return null
   }
 }
 