import { Assets } from '@/components/pages/assets/AssetTable.tsx'

export const assets: Assets[] = [
  {
    id: '1',
    url: 'https://example.com/image1.jpg',
    name: 'Beach Sunset',
    type: 'Image',
    format: 'jpg',
    size: '2.1MB',
    tags: ['nature', 'sunset', 'beach'],
    updated_at: '2024-10-20'
  },
  {
    id: '2',
    url: 'https://example.com/video1.mp4',
    name: 'Mountain Hike',
    type: 'Video',
    format: 'mp4',
    size: '15MB',
    tags: ['nature', 'mountain', 'hiking'],
    updated_at: '2024-10-21'
  },
  {
    id: '3',
    url: 'https://example.com/document1.pdf',
    name: 'Project Plan',
    type: 'Document',
    format: 'pdf',
    size: '500KB',
    tags: ['project', 'planning', 'document'],
    updated_at: '2024-10-22'
  },
  {
    id: '4',
    url: 'https://example.com/audio1.mp3',
    name: 'Forest Ambience',
    type: 'Audio',
    format: 'mp3',
    size: '3MB',
    tags: ['nature', 'forest', 'ambience'],
    updated_at: '2024-10-23'
  },
  {
    id: '5',
    url: 'https://example.com/image2.png',
    name: 'City Skyline',
    type: 'Image',
    format: 'png',
    size: '1.8MB',
    tags: ['city', 'skyline', 'urban'],
    updated_at: '2024-10-24'
  }
]
