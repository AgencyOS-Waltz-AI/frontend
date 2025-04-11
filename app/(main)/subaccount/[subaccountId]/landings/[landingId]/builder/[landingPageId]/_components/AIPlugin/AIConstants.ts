export const AI_BUTTON_ID = 'ai-button'
export const PANEL_ID = 'ai-dialog-panel'
export const ANTHROPIC_API_KEY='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'


export const UTM_VALIDATION = {
  MIN_LENGTH: 2,
  MAX_LENGTH: 150, // Increased to accommodate longer campaign names
  // Updated pattern to allow:
  // - Letters (a-z, A-Z)
  // - Numbers (0-9)
  // - Underscores (_)
  // - Hyphens (-)
  // - Plus signs (+)
  // - Commas (,)
  // - Parentheses ()
  // - Spaces ( )
  // - Periods/dots (.)
  // Examples:
  // - "Black Friday sale"        ✓ (spaces)
  // - "v1.0.1"                  ✓ (dots)
  // - "Cost Per Click (CPC)"    ✓ (spaces and parentheses)
  // - "em_mktgm.2023"           ✓ (underscore and dot)
  // - "Summer's Sale"            ✓ (apostrophe)
  // Length requirements:
  // - Minimum 2 characters
  // - Maximum 150 characters
  // eslint-disable-next-line no-useless-escape
  PATTERN: /^[a-zA-Z0-9_\-+,() \.']+$/,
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

/**
 * Validates UTM parameter values
 * Examples of valid values:
 * Campaign: Black Friday sale, 20220922_WK12_COH_OTL.v2, v1.0.1_launch
 * Content: Connect60sBrand1.description, variation 2.0
 * Medium: Cost Per Click (CPC), em_mktgm.2023
 * Source: Facebook.com, SFMC v2.1, Google Ads
 * Term: Amperity_COHNA.2023, Brand Keywords v1
 */
export const validateUtmValue = (
  value: string,
  fieldName: string
): { isValid: boolean; error?: string } => {
  // Check for empty value
  if (!value.trim()) {
    return { isValid: false, error: `${fieldName} cannot be empty` }
  }

  // Check minimum length
  if (value.length < UTM_VALIDATION.MIN_LENGTH) {
    return {
      isValid: false,
      error: `${fieldName} must be at least ${UTM_VALIDATION.MIN_LENGTH} characters`
    }
  }

  // Check maximum length
  if (value.length > UTM_VALIDATION.MAX_LENGTH) {
    return {
      isValid: false,
      error: `${fieldName} must be less than ${UTM_VALIDATION.MAX_LENGTH} characters`
    }
  }

  // Check pattern with updated error message
  if (!UTM_VALIDATION.PATTERN.test(value)) {
    return {
      isValid: false,
      error: `${fieldName} can only contain letters, numbers, spaces, and basic punctuation (_, -, +, ,, (), ', .)`
    }
  }

  // Check for common test values to prevent test data in production
  if (UTM_VALIDATION.COMMON_VALUES.includes(value.toLowerCase())) {
    return {
      isValid: false,
      error: `${fieldName} cannot be a test or placeholder value`
    }
  }

  return { isValid: true }
}

/**
 * Formats UTM value for prompt by replacing certain characters with spaces
 * Keeps special characters that might be meaningful in the context
 */
export const formatUtmValueForPrompt = (value: string): string => {
  return value
    .replace(/_/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\+/g, ' plus ')
    .replace(/\s+/g, ' ') // Normalize multiple spaces to single space
    .trim()
}
