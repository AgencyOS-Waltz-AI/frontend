export const AI_BUTTON_ID = 'ai-button'
export const PANEL_ID = 'ai-dialog-panel'

export const UTM_VALIDATION = {
  MAX_LENGTH: 100,
  PATTERN: /^[a-zA-Z0-9_-]+$/,
  COMMON_VALUES: [
    'lorem',
    'ipsum',
    'test',
    'testing',
    'demo',
    'example',
    'undefined',
    'null',
    'none',
    'empty',
    'default'
  ]
}

export const validateUtmValue = (
  value: string,
  fieldName: string
): { isValid: boolean; error?: string } => {
  // Check for empty value
  if (!value.trim()) {
    return { isValid: false, error: `${fieldName} cannot be empty` }
  }

  // Check length
  if (value.length > UTM_VALIDATION.MAX_LENGTH) {
    return {
      isValid: false,
      error: `${fieldName} must be less than ${UTM_VALIDATION.MAX_LENGTH} characters`
    }
  }

  // Check pattern (alphanumeric, underscores, and hyphens only)
  if (!UTM_VALIDATION.PATTERN.test(value)) {
    return {
      isValid: false,
      error: `${fieldName} can only contain letters, numbers, underscores, and hyphens`
    }
  }

  // Check for common test values
  if (UTM_VALIDATION.COMMON_VALUES.includes(value.toLowerCase())) {
    return {
      isValid: false,
      error: `${fieldName} cannot be a test or placeholder value`
    }
  }

  return { isValid: true }
}

export const formatUtmValueForPrompt = (value: string): string => {
  return value.replace(/_/g, ' ').replace(/-/g, ' ')
}
