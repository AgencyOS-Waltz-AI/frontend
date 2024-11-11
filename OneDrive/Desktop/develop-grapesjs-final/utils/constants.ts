import { z } from 'zod'

import {
  ILandingPreview,
  ISidebarLink,
  ISortOption
} from '../types/projectTypes'
import landingCardPlaceholder from '@/public/images/landingCardPlaceholder.png'
import { v4 as uuid } from 'uuid'

export const sidebarLinks: ISidebarLink[] = [
  {
    title: 'Dashboard',
    path: 'dashboard',
    id: uuid()
  },
  {
    title: 'Landing Pages',
    path: 'landings',
    id: uuid()
  },
  {
    title: 'Analytics',
    path: 'analytics',
    id: uuid()
  },
  {
    title: 'Assets',
    id: uuid(),
    path: "assets",
    subLinks: [
      { title: 'Files', path: 'assets/files', id: uuid() },
      { title: 'Folders', path: 'assets/folders', id: uuid() }
    ]
  },
  {
    title: 'Management',
    path: 'management',
    id: uuid()
  },
  {
    title: 'Campaign',
    path: 'campaign',
    id: uuid()
  },
  {
    title: 'Content',
    path: 'content',
    id: uuid()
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
