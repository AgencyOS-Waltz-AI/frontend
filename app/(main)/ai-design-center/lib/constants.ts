// app/(main)/ai-design-center/lib/constants.ts
import { v4 as uuid } from 'uuid'
import { ISidebarLink } from './types'

export const aiDesignCenterLinks: ISidebarLink[] = [
  {
    title: 'Back to Waltz',
    path: '/',
    id: uuid(),
    isHeader: true
  },
  {
    title: 'AI Design Center',
    path: '/ai-design-center/main',
    id: uuid(),
    icon: '/images/ai-design-center-icon.svg',
    className: 'text-[#FE6434]'
  },
  {
    title: 'Generate AI Image',
    path: '/ai-design-center/generate-image',
    id: uuid(),
    icon: '/images/generate-ai-image-icon.svg'
  },
  {
    title: 'Image Editor',
    path: '/ai-design-center/generate-image',
    id: uuid(),
    icon: '/images/image-editor-icon.svg'
  },
  // {
  //   title: 'AI Social Media',
  //   path: '',
  //   id: uuid(),
  //   icon: "/images/ai-social-media-icon.svg"
  // },
  {
    title: 'Manage Assets',
    path: '/ai-design-center/manage-assets',
    id: uuid(),
    icon: '/images/manage-assets-icon.svg'
  }
]

export const tools = [
  {
    title: 'AI Image Generation',
    image: '/images/ai-image-generation-interface.png',
    path: '/ai-design-center/generate-image'
  },
  {
    title: 'Image Editor',
    image: '/images/image-editor.png',
    path: '/ai-design-center/image-editor'
  },
  {
    title: 'Social Media Generation',
    image: '/images/social-media.png',
    path: '/ai-design-center/social-media'
  },
  {
    title: 'Manage Assets',
    image: '/images/manage-assets.png',
    path: '/ai-design-center/manage-assets'
  }
]
export const categories = [
  { label: 'Waltz Generations', value: 'all' },
  { label: 'My AI Generations', value: 'mygenerated' }
]
