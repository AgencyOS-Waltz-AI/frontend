import { LOCATION_GROUPED_OPTIONS } from '../event-types/constants'

export const sanitizeEmail = (email: string) => {
  return email.replace(/[^a-zA-Z0-9]/g, '-')
}

// Helper function to get location text
export const getLocationText = (type: string) => {
  for (const group of LOCATION_GROUPED_OPTIONS) {
    const location = group.options.find(opt => opt.type === type)
    if (location) return location.text
  }
  return type
}
