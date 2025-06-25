/**
 * Utility functions for slug processing and validation
 */

export interface SlugValidationResult {
  isValid: boolean
  error: string | null
  processedSlug: string
}

/**
 * Validates a slug according to common slug rules
 */
export const validateSlug = (slug: string): string | null => {
  if (!slug || slug.trim() === '') {
    return 'Slug cannot be empty'
  }

  // Only allow alphanumeric characters and hyphens
  const slugRegex = /^[a-zA-Z0-9-]+$/
  if (!slugRegex.test(slug)) {
    return 'Slug can only contain letters, numbers, and hyphens'
  }

  // Check for consecutive hyphens
  if (slug.includes('--')) {
    return 'Slug cannot contain consecutive hyphens'
  }

  // Check for hyphens after forward slash
  if (slug.includes('/-')) {
    return 'Slug cannot contain hyphens after forward slash'
  }

  // Check if starts with hyphen
  if (slug.startsWith('-')) {
    return 'Slug cannot start with a hyphen'
  }

  // Check if ends with hyphen
  if (slug.endsWith('-')) {
    return 'Slug cannot end with a hyphen'
  }

  return null
}

/**
 * Sanitizes a slug by converting spaces to hyphens and cleaning up invalid characters
 */
export const sanitizeSlug = (input: string): string => {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-') // Replace all spaces with hyphens
    .replace(/[^a-zA-Z0-9-]/g, '') // Remove any characters that aren't alphanumeric or hyphens
    .replace(/-+/g, '-') // Replace multiple consecutive hyphens with single hyphen
    .replace(/^-+/, '') // Remove leading hyphens only
}

/**
 * Processes a slug with immediate space conversion and full validation
 */
export const processSlug = (rawSlug: string): SlugValidationResult => {
  // Immediately convert spaces to hyphens for better user experience
  let processedSlug = rawSlug
  if (rawSlug.includes(' ')) {
    processedSlug = rawSlug.replace(/\s+/g, '-')
  }

  // Apply full sanitization
  processedSlug = sanitizeSlug(processedSlug)

  // Additional cleanup for specific cases
  processedSlug = processedSlug.replace(/\/-/g, '/') // Remove hyphens after forward slash

  // Validate the processed slug
  const validationError = validateSlug(processedSlug)

  return {
    isValid: !validationError,
    error: validationError,
    processedSlug
  }
}
