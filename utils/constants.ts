import { z } from 'zod'

import {
  ILandingPreview,
  ISidebarLink,
  ISortOption
} from '../types/projectTypes'
import landingCardPlaceholder from '@/public/images/landingCardPlaceholder.png'
import { v4 as uuid } from 'uuid'
import {
  LayoutDashboard,
  AppWindow,
  ChartPie,
  Settings,
  ChartCandlestick,
  Building2,
  TableOfContents,
  File,
  Folder,
  Copy,
  Edit,
  FolderOpen,
  Share2,
  Trash
} from 'lucide-react'
import { IPredictionCard } from '@/components/analytics/AI-prediction/PredictionCard'
import { device_type } from '@/context/analytics-context/types'
import { device_type } from '@/context/analytics-context/types'

export const sidebarLinks: ISidebarLink[] = [
  {
    title: 'Dashboard',
    path: 'dashboard',
    id: uuid(),
    icon: LayoutDashboard
  },
  {
    title: 'Landing Pages',
    path: 'landings',
    id: uuid(),
    icon: AppWindow
  },
  {
    title: 'Analytics',
    path: 'analytics',
    id: uuid(),
    icon: ChartPie,
    subLinks: [
      {
        title: 'Speed Performance',
        path: 'analytics/speed-performance',
        id: uuid()
      },
      {
        title: 'Click Stream',
        path: 'analytics/click-stream',
        id: uuid()
      },
      {
        title: 'Regional Map',
        path: 'analytics/regional-maps',
        id: uuid()
      },
      {
        title: 'Heatmaps',
        path: 'analytics/heat-maps',
        id: uuid()
      },
      {
        title: 'Drop Off',
        path: 'analytics/drop-off',
        id: uuid()
      },
      {
        title: 'User Behaviour',
        path: 'analytics/user-behaviour',
        id: uuid()
      },
      {
        title: 'Predictive Modeling',
        path: 'analytics/predictive-modeling',
        id: uuid()
      }
    ]
  },
  {
    title: 'Assets',
    id: uuid(),
    path: 'assets',
    icon: ChartCandlestick,
    subLinks: [
      { title: 'Files', path: 'assets/files', id: uuid(), icon: File },
      { title: 'Folders', path: 'assets/folders', id: uuid(), icon: Folder }
    ]
  },
  {
    title: 'Management',
    path: 'management',
    id: uuid(),
    icon: Settings
  },
  {
    title: 'Campaign',
    path: 'campaign',
    id: uuid(),
    icon: Building2
  },
  {
    title: 'Content',
    path: 'content',
    id: uuid(),
    icon: TableOfContents
  }
]

export const landingPagesSortOptions: ISortOption[] = [
  {
    title: 'Date created',
    value: 'created'
  },
  {
    title: 'Date updated',
    value: 'updated'
  },
  {
    title: 'Name A - Z',
    value: 'a-z'
  },
  {
    title: 'Name Z - A',
    value: 'z-a'
  }
]

export const landingPreviews: ILandingPreview[] = [
  {
    title: 'Landing Page 1',
    updateDate: new Date(),
    imageUrl: landingCardPlaceholder.src,
    subaccountId: '79baa551-5d1c-4637-a3ba-9ab274381a31',
    landingId: 'e64ca8b5-9a28-4573-a5fa-77c661bc483f',
    landingPageId: 'fe057e4a-0956-48b4-9f30-953595f5f9bb'
  },
  {
    title: 'Landing Page 2',
    updateDate: new Date(),
    imageUrl: landingCardPlaceholder.src,
    subaccountId: '79baa551-5d1c-4637-a3ba-9ab274381a31',
    landingId: 'e64ca8b5-9a28-4573-a5fa-77c661bc483f',
    landingPageId: 'fe057e4a-0956-48b4-9f30-953595f5f9bb'
  },
  {
    title: 'Landing Page 3',
    updateDate: new Date(),
    imageUrl: landingCardPlaceholder.src,
    subaccountId: '79baa551-5d1c-4637-a3ba-9ab274381a31',
    landingId: 'e64ca8b5-9a28-4573-a5fa-77c661bc483f',
    landingPageId: 'fe057e4a-0956-48b4-9f30-953595f5f9bb'
  },
  {
    title: 'Landing Page 4',
    updateDate: new Date(),
    imageUrl: landingCardPlaceholder.src,
    subaccountId: '79baa551-5d1c-4637-a3ba-9ab274381a31',
    landingId: 'e64ca8b5-9a28-4573-a5fa-77c661bc483f',
    landingPageId: 'fe057e4a-0956-48b4-9f30-953595f5f9bb'
  },
  {
    title: 'Landing Page 5',
    updateDate: new Date(),
    imageUrl: landingCardPlaceholder.src,
    subaccountId: '79baa551-5d1c-4637-a3ba-9ab274381a31',
    landingId: 'e64ca8b5-9a28-4573-a5fa-77c661bc483f',
    landingPageId: 'fe057e4a-0956-48b4-9f30-953595f5f9bb'
  }
]

export const industriesOptions = [
  { text: 'Health care', value: 'health_care' },
  { text: 'Finance', value: 'finance' },
  { text: 'Technology', value: 'technology' },
  { text: 'Education', value: 'education' },
  { text: 'Other', value: 'other' }
]

export const employeesOptions = [
  { text: '1-10', value: '1-10' },
  { text: '10-50', value: '10-50' },
  { text: '50-200', value: '50-200' },
  { text: '200+', value: '200+' }
]

export const pricingCards = [
  {
    title: 'Basic Plan',
    priceStarts: 'From',
    price: '14$',
    duration: 'Per month',
    highlight: 'Key features',
    features: [
      'Up to 10 landing page per month',
      'Access to standard templates',
      'Basic AI A/b testing',
      'Email support'
    ],
    priceId: 'price_1OYxkqFj9oKEERu1KfJGWxgN'
  },
  {
    title: 'Business Plan',
    priceStarts: 'From',
    price: '45$',
    duration: 'Per month',
    highlight: 'Key features',
    features: [
      'Up to 50  landing page per month',
      'Access to premium templates',
      'Advanced AI A/b testing',
      'Comprehensive analytics',
      'Priority email support'
    ],
    priceId: 'price_1OYxkqFj9oKEERu1KfJGWxgN'
  },
  {
    title: 'Enterprise Plan',
    priceStarts: '',
    price: 'Contact sales',
    duration: '',
    highlight: 'Everything in Starter, plus',
    features: [
      'Unlimited content pieces',
      'Full suite of AI tools and integrations',
      'Full suite of AI tools and integrations',
      'Team collaboration features',
      'Priority phone and email support'
    ],
    priceId: ''
  }
]

export const ContactUserFormSchema = z.object({
  name: z.string().min(1, 'Required'),
  email: z.string().email()
})

export const menuOptions = [
  {
    label: 'Settings',
    icon: Settings,
    action: () => { },
    divider: true,
    disabled: true
  },
  { label: 'Edit', icon: Edit, action: () => { } },
  { label: 'Duplicate', icon: Copy, action: () => { } },
  {
    label: 'Move to folder',
    icon: FolderOpen,
    action: () => { },
    disabled: true
  },
  { label: 'Share', icon: Share2, action: () => { }, disabled: true },
  { label: 'Delete', icon: Trash, action: () => { } }
]

export type dialogInfo = {
  type: string
  landingPageId: string
}

export const analyticsMapsTypes = [
  {
    identifier: 'heat_map',
    type: 'heatmaps',
    path: 'heat-maps',
    id: uuid(),
    name: 'Heatmaps'
  },
  {
    identifier: 'countries_regional_map',
    type: 'regionalmaps',
    path: 'regional-maps',
    id: uuid(),
    name: 'Regional Maps'
  }
]

export const DEFAULT_AGENCY_ID = 'b496696e-b63e-4365-9ed3-ee9f47b81b01'

export const NotFormData = ['button']
export const analyticsPeriodFilterStates = ['last 7 days', 'last month']

export const predictionColors = ['#FEF3E6', '#F5EEFF', '#FFFBE6', '#FFECF2']

export const speedPerformancePredictionData: IPredictionCard[] = [
  {
    heading: 'Page Load Time Prediction',
    aiPrediction:
      'Page load time on mobile is expected to increase by 0.3 seconds over the next week due to high traffic.',
    recommendation:
      'Optimize media files and use a CDN to improve mobile speed.',
    percentage: '+0.3s',
    bgColor: '#F5EEFF',
    iconBgColor: '#9B56FE'
  },
  {
    heading: 'Server Response Time Prediction',
    aiPrediction:
      'Desktop response times are predicted to improve by 0.1 seconds next week due to planned server upgrades in North America.',
    recommendation:
      'Notify users about upcoming maintenance windows to prevent traffic spikes.',
    percentage: '+0.1s',
    bgColor: '#FEF3E6',
    iconBgColor: '#F68601'
  },
  {
    heading: 'Time to First Byte (TTFB) Prediction',
    aiPrediction:
      'Desktop response times are predicted to improve by 0.1 seconds next week due to planned server upgrades in North America.',
    recommendation:
      'Notify users about upcoming maintenance windows to prevent traffic spikes.',
    percentage: '+0.1s',
    bgColor: '#FFFBE6',
    iconBgColor: '#FAD801'
  },
  {
    heading: 'User Engagement Prediction',
    aiPrediction:
      'Desktop drop-off rate are predicted to reduce by 10% next week due to planned server upgrades in North America.',
    recommendation:
      'Notify users about upcoming maintenance windows to prevent traffic spikes.',
    percentage: '+10%',
    bgColor: '#FFECF2',
    iconBgColor: '#FF5C39'
  }
]

export const clickStramPredictionData: IPredictionCard[] = [
  {
    heading: 'Clickstream Data',
    aiPrediction:
      'Page load time on mobile is expected to increase by 0.3 seconds over the next week due to high traffic',
    recommendation:
      'Optimize media files and use a CDN to improve mobile speed.',
    percentage: '+0.3s',
    bgColor: '#F4E8FF', // Light purple background
    iconBgColor: '#9B56FE'
  },
  {
    heading: 'Top Click Areas',
    aiPrediction:
      'Desktop response times are predicted to improve by 0.1 seconds next week due to planned server upgrades in North America',
    recommendation:
      'Notify users about upcoming maintenance windows to prevent traffic spikes.',
    percentage: '+0.1s',
    bgColor: '#FFF5E4',
    iconBgColor: '#F68601'
  }
]

export const predictiveModelPredictionData: IPredictionCard[] = [
  {
    heading: 'Traffic Rate',
    aiPrediction:
      'Desktop response data visits are Predicted to increase by 20% in the next 30 days.',
    recommendation:
      'Notify users about upcoming maintenance windows to prevent traffic spikes.',
    percentage: '+0.3s',
    bgColor: '#F5EEFF', // Light purple background
    iconBgColor: '#9B56FE'
    bgColor: '#F5EEFF', // Light purple background
    iconBgColor: '#9B56FE'
  },
  {
    heading: 'Conversion Rate',
    aiPrediction:
      'Desktop response times are predicted to rise to 5% by the end of the month..',
    recommendation:
      'Notify users about upcoming maintenance windows to prevent traffic spikes.',
    percentage: '+0.1s',
    bgColor: '#FEF3E6', // Light orange background
    iconBgColor: '#F68601'
  }
]

export const trafficSources: string[] = [
  'direct',
  'website',
  'search',
  'social',
  'campaign'
]

export const userSegments: string[] = ['new', 'returning', 'returningCustomer']

export const kpis: string[] = ['Traffic', 'Conversion Rate', 'Bounce Rate']

export const desktopFields = {
  label: 'Device type',
  key: 'device_type',
  placeholder: 'Select device type',
  options: [
    {
      label: 'Desktop',
      value: device_type.desktop
    },
    {
      label: 'Tablet',
      value: device_type.tab
    },
    {
      label: 'Mobile',
      value: device_type.mobile
    }
  ],
  metaData: ['desktop', 'tab', 'tablet', 'mobile', 'device type']
}

export const userSegmentsFields = {
  label: 'User segments',
  key: 'user_segment',
  placeholder: 'Select user segment',
  options: userSegments.map(item => ({ label: item, value: item })),
  metaData: [
    'User segments',
    'user_segment',
    ...userSegments.map(userSegment => userSegment.toLowerCase())
  ]
}

export const trafficSourcesFields = {
  label: 'Traffic source',
  key: 'traffic_source',
  placeholder: 'Select traffic source',
  options: trafficSources.map(item => ({ label: item, value: item })),
  metaData: [
    'traffic source',
    ...trafficSources.map(trafficSource => trafficSource.toLowerCase())
  ]
}

export const kpisFields = {
  label: 'KPIs',
  key: 'kpi',
  placeholder: 'Select KPI',
  options: kpis.map(item => ({ label: item, value: item })),
  metaData: ['kpis', ...kpis.map(kpi => kpi.toLowerCase())]
}

export const userBehaviourPredictionData: IPredictionCard[] = [
  {
    heading: 'Drop-off Rate Prediction',
    aiPrediction:
      'The drop-off rate is predicted to increase by 25% due to upcoming changes in user behavior patterns.',
    recommendation:
      'Implement personalized content strategies to reduce drop-offs and enhance user engagement.',
    percentage: '+25%',
    bgColor: '#F5EEFF' // Light purple background
  },
  {
    heading: 'Conversion Rate Prediction',
    aiPrediction:
      'The conversion rate is predicted to increase by 25% based on the analysis of recent marketing efforts.',
    recommendation:
      'Focus on optimizing landing pages and ensuring seamless checkout experiences.',
    percentage: '+25%',
    bgColor: '#FEF3E6', // Light orange background
    iconBgColor: '#F68601'
  }
]

export const trafficSources: string[] = [
  'direct',
  'website',
  'search',
  'social',
  'campaign'
]

export const userSegments: string[] = ['new', 'returning', 'returningCustomer']

export const kpis: string[] = ['Traffic', 'Conversion Rate', 'Bounce Rate']

export const desktopFields = {
  label: 'Device type',
  key: 'device_type',
  placeholder: 'Select device type',
  options: [
    {
      label: 'Desktop',
      value: device_type.desktop
    },
    {
      label: 'Tablet',
      value: device_type.tab
    },
    {
      label: 'Mobile',
      value: device_type.mobile
    }
  ],
  metaData: ['desktop', 'tab', 'tablet', 'mobile', 'device type']
}

export const userSegmentsFields = {
  label: 'User segments',
  key: 'user_segment',
  placeholder: 'Select user segment',
  options: userSegments.map(item => ({ label: item, value: item })),
  metaData: [
    'User segments',
    'user_segment',
    ...userSegments.map(userSegment => userSegment.toLowerCase())
  ]
}

export const trafficSourcesFields = {
  label: 'Traffic source',
  key: 'traffic_source',
  placeholder: 'Select traffic source',
  options: trafficSources.map(item => ({ label: item, value: item })),
  metaData: [
    'traffic source',
    ...trafficSources.map(trafficSource => trafficSource.toLowerCase())
  ]
}

export const kpisFields = {
  label: 'KPIs',
  key: 'kpi',
  placeholder: 'Select KPI',
  options: kpis.map(item => ({ label: item, value: item })),
  metaData: ['kpis', ...kpis.map(kpi => kpi.toLowerCase())]
}

export const userBehaviourPredictionData: IPredictionCard[] = [
  {
    heading: 'Drop-off Rate Prediction',
    aiPrediction:
      'The drop-off rate is predicted to increase by 25% due to upcoming changes in user behavior patterns.',
    recommendation:
      'Implement personalized content strategies to reduce drop-offs and enhance user engagement.',
    percentage: '+25%',
    bgColor: '#F5EEFF' // Light purple background
  },
  {
    heading: 'Conversion Rate Prediction',
    aiPrediction:
      'The conversion rate is predicted to increase by 25% based on the analysis of recent marketing efforts.',
    recommendation:
      'Focus on optimizing landing pages and ensuring seamless checkout experiences.',
    percentage: '+25%',
    bgColor: '#FEF3E6' // Light orange background
  },
  {
    heading: 'Engagement Time Prediction',
    aiPrediction:
      'Engagement time is expected to rise by 25% due to improved content and UI updates.',
    recommendation:
      'Continue to refine content strategies and invest in interactive elements.',
    percentage: '+25%',
    bgColor: '#FFFBE6' // Light yellow background
  },
  {
    heading: 'Click-through Rate (CTR) Prediction',
    aiPrediction:
      'Click-through rates are anticipated to improve by 25% due to the introduction of new targeted campaigns.',
    recommendation:
      'Enhance targeting strategies and improve ad copy for better engagement.',
    percentage: '+25%',
    bgColor: '#FFECF2' // Light red/pink background
  }
]

export const trafficSources: string[] = [
  'direct',
  'website',
  'search',
  'social',
  'campaign'
]

export const userSegments: string[] = ['new', 'returning', 'returningCustomer']

export const kpis: string[] = ['Traffic', 'Conversion Rate', 'Bounce Rate']

export const desktopFields = {
  label: 'Device type',
  key: 'device_type',
  placeholder: 'Select device type',
  options: [
    {
      label: 'Desktop',
      value: device_type.desktop
    },
    {
      label: 'Tablet',
      value: device_type.tab
    },
    {
      label: 'Mobile',
      value: device_type.mobile
    }
  ],
  metaData: ['desktop', 'tab', 'tablet', 'mobile', 'device type']
}

export const userSegmentsFields = {
  label: 'User segments',
  key: 'user_segment',
  placeholder: 'Select user segment',
  options: userSegments.map(item => ({ label: item, value: item })),
  metaData: [
    'User segments',
    'user_segment',
    ...userSegments.map(userSegment => userSegment.toLowerCase())
  ]
}

export const trafficSourcesFields = {
  label: 'Traffic source',
  key: 'traffic_source',
  placeholder: 'Select traffic source',
  options: trafficSources.map(item => ({ label: item, value: item })),
  metaData: [
    'traffic source',
    ...trafficSources.map(trafficSource => trafficSource.toLowerCase())
  ]
}

export const kpisFields = {
  label: 'KPIs',
  key: 'kpi',
  placeholder: 'Select KPI',
  options: kpis.map(item => ({ label: item, value: item })),
  metaData: ['kpis', ...kpis.map(kpi => kpi.toLowerCase())]
}
