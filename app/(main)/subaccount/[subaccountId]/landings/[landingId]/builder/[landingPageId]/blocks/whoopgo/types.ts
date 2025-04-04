// This file is only kept for import compatibility with existing templates
// The WhoopGoTemplate category has been changed from 'WhoopGo' to 'Templates'
// Once the templates are fully migrated, this file can be safely deleted.

export interface WhoopGoTemplate {
  id: string
  label: string
  category: 'Templates'
  content: string
  thumbnail?: string
  head?: string
  attributes?: {
    class?: string
    [key: string]: unknown
  }
  metadata: {
    name: string
    description: string
    version: string
  }
}
