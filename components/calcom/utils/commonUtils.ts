import { LOCATION_GROUPED_OPTIONS } from '../event-types/constants'

export const sanitizeEmail = (email: string) => {
  return email.replace(/[^a-zA-Z0-9]/g, '-')
}

// Helper function to get location text
export const getLocationText = (type: string) => {
  switch (type) {
    case 'integrations:zoom':
      return 'Zoom Video'
    default: {
      for (const group of LOCATION_GROUPED_OPTIONS) {
        const location = group.options.find(opt => opt.type === type)
        if (location) return location.text
      }
      return type
    }
  }
}

// Returns true if the given ISO date string is in the past, false otherwise
export function isPastDate(dateString: string): boolean {
  const inputDate = new Date(dateString)
  const now = new Date()
  return inputDate < now
}
