/**
 * Utility functions for duration processing and validation
 */

export interface DurationValidationResult {
  isValid: boolean
  error: string | null
  processedDuration: string
}

/**
 * Validates a duration according to common duration rules
 */
export const validateDuration = (duration: string): string | null => {
  if (!duration || duration.trim() === '') {
    return 'Duration cannot be empty'
  }

  // Only allow digits
  const numericRegex = /^\d+$/
  if (!numericRegex.test(duration)) {
    return 'Duration can only contain numbers'
  }

  const num = parseInt(duration)
  if (isNaN(num)) {
    return 'Duration must be a valid number'
  }

  if (num <= 0) {
    return 'Duration must be greater than 0'
  }

  // Optional: Add maximum duration limit (e.g., 24 hours = 1440 minutes)
  if (num > 1440) {
    return 'Duration cannot exceed 24 hours (1440 minutes)'
  }

  return null
}

/**
 * Sanitizes a duration by removing non-numeric characters
 */
export const sanitizeDuration = (input: string): string => {
  return input.trim().replace(/[^0-9]/g, '') // Remove any characters that aren't digits
}

/**
 * Processes a duration with immediate character filtering and full validation
 */
export const processDuration = (
  rawDuration: string
): DurationValidationResult => {
  // Apply sanitization to remove non-numeric characters
  const processedDuration = sanitizeDuration(rawDuration)

  // Validate the processed duration
  const validationError = validateDuration(processedDuration)

  return {
    isValid: !validationError,
    error: validationError,
    processedDuration
  }
}

/**
 * Formats duration for display (e.g., "30" becomes "30 minutes")
 */
export const formatDuration = (duration: string): string => {
  if (!duration || duration.trim() === '') {
    return ''
  }

  const num = parseInt(duration)
  if (isNaN(num) || num <= 0) {
    return ''
  }

  switch (true) {
    case num === 1:
      return '1 minute'
    case num < 60:
      return `${num} minutes`
    case num === 60:
      return '1 hour'
    case num < 120:
      return `1 hour ${num - 60} minutes`
    default: {
      const hours = Math.floor(num / 60)
      const minutes = num % 60
      if (minutes === 0) {
        return `${hours} hours`
      } else {
        return `${hours} hours ${minutes} minutes`
      }
    }
  }
}
