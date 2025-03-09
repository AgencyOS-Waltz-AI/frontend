'use client';

import {
  PredictiveModelingResponse,
  DropOffPercentageStep
} from '@/context/analytics-context/types';
import { ResponseClickStreams, ResponseDropDownAnalysis, ResponseRegionalMapData, ResponseSpeedPerformance, ResponseUserBehaviourAnalysis } from './services';
import axios from 'axios';
import { createClient } from '@/utils/supabase/client';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_MATOMO_API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 60000
});

api.interceptors.request.use(async (config) => {
  try {
    const supabase = createClient();
    const { data: { session } } = await supabase.auth.getSession();
    
    if (session?.access_token) {
      config.headers.Authorization = `Bearer ${session.access_token}`;
    }
  } catch (error) {
    console.error('Error setting Matomo API token:', error);
  }
  
  return config;
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const makeApiRequest = async (endpoint: string, payload: any) => {
  try {
    const response = await api.post(endpoint, payload);
    return response.data;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(`Error fetching data from Matomo API: ${error.message}`);
    return null;
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getClickStreamVisitDetails = async (payload: any): Promise<ResponseClickStreams | null> => 
  makeApiRequest('/clickstream/visit-details', {
    site_id: payload.site_id || -1,
    period: payload.period || 'last month',
    date: payload.date || 'today',
    filter_limit: payload.filter_limit || -1,
    expanded: payload.expanded || 1,
    type: payload.type || 'section'
  });

// eslint-disable-next-line @typescript-eslint/no-explicit-any
  export const getPageSpeedPerformance = async (payload: any): Promise<ResponseSpeedPerformance | null> => 
  makeApiRequest('/speed-performance/page-performance', {
    site_id: payload.site_id || -1,
    period: payload.period || 'last month',
    device_type: payload.device_type || 'desktop',
    traffic_source: payload.traffic_source || '',
    location_type: payload.location_type || '',
    locations: payload.locations || []
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getUserBehaviourAnalysis = async (payload: any): Promise<ResponseUserBehaviourAnalysis[] | null> => 
  makeApiRequest('/user-behaviours-analysis/users-per-time', {
    site_id: payload.site_id || -1,
    period: payload.period || 'last month',
    device_type: payload.device_type || 'desktop',
    ...(payload.location_type && { location_type: payload.location_type }),
    ...(payload.locations?.length > 0 && { locations: payload.locations }),
    ...(payload.user_segment && { user_segment: payload.user_segment }),
    ...(payload.traffic_source && { traffic_source: payload.traffic_source })
  });


// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getDropOffAnalysis = async (payload: any): Promise<ResponseDropDownAnalysis[] | null> => 
  makeApiRequest('/drop-off-analysis/drop-off-percentage', {
    site_id: payload.site_id || -1,
    funnel_id: payload.funnel_id || -1,
    period: payload.period || 'last 7 days',
    device_type: payload.device_type || 'desktop',
    ...(payload.traffic_source && { traffic_source: payload.traffic_source }),
    ...(payload.user_segment && { user_segment: payload.user_segment }),
    ...(payload.kpi && { kpi: payload.kpi })
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getRegionalMapData = async (payload: any): Promise<ResponseRegionalMapData[] | null> => 
  makeApiRequest('/regional-map/regional-map-data', {
    site_id: payload.site_id || -1,
    period: payload.period || 'last month',
    device_type: payload.device_type || 'desktop',
    location_type: payload.location_type || 'worldwide',
    ...(payload.location && { location: payload.location }),
    user_segment: payload.user_segment || 'new',
    traffic_source: payload.traffic_source || 'direct'
  });

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getPredictiveModeling = async (payload: any): Promise<PredictiveModelingResponse | null> => {
  const { site_id = -1, ...filters } = payload;
  return makeApiRequest(`/matomo/dropoff-ai/predict/nb_visits/${site_id}`, filters);
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getDropOffPercentage = async (payload: any): Promise<DropOffPercentageStep[] | null> => 
  makeApiRequest('/drop-off-analysis/drop-off-percentage', {
    // console.log("payload", payload)
    site_id: payload.site_id,
    period: payload.period || 'last month',
    device_type: payload.device_type || 'desktop',
    ...(payload.funnel_id && { funnel_id: payload.funnel_id }),
    ...(payload.user_segment && { user_segment: payload.user_segment }),
    ...(payload.traffic_source && { traffic_source: payload.traffic_source }),
    ...(payload.kpi && { kpi: payload.kpi })
  });