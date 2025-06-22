export interface IConnectionItem {
  id: string
  icon: React.ReactNode
  name: string
  description: string
  screenshots: string[]
  pricing: string
  contact: {
    website: string
    email: string
  }
}

export interface IProps {
  params: { id: string }
}
