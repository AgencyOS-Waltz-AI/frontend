export interface WhoopGoTemplate {
  id: string
  label: string
  category: 'WhoopGo'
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
