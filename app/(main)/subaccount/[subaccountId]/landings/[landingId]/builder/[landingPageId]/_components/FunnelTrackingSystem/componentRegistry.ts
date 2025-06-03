/**
 * Component Registry for Funnel Tracking System
 * 
 * This registry defines which components should be tracked as funnel steps
 * and which should be excluded. It provides a centralized configuration
 * for the entire funnel tracking system.
 */

export interface ComponentConfig {
  /** Whether this component type should be tracked */
  trackable: boolean;
  
  /** Priority level for funnel tracking */
  defaultPriority: 'high' | 'medium' | 'low';
  
  /** Human-readable description of the component */
  description: string;
  
  /** Whether this component typically represents a conversion action */
  isConversionAction: boolean;
  
  /** Alternative component types that should also match this config */
  aliases?: string[];
  
  /** Keywords that indicate high-priority variants of this component */
  highPriorityKeywords?: string[];
}

/**
 * Master component registry defining tracking behavior for all component types
 */
export const COMPONENT_REGISTRY: Record<string, ComponentConfig> = {
  // ========== HIGH-PRIORITY TRACKABLE COMPONENTS ==========
  // These are conversion-critical elements that should always be tracked
  
  'form': {
    trackable: true,
    defaultPriority: 'high',
    description: 'Form container for lead capture',
    isConversionAction: true,
    aliases: ['custom-form', 'contact-form', 'lead-form']
  },
  
  'custom-form': {
    trackable: true,
    defaultPriority: 'high',
    description: 'Custom form component with advanced features',
    isConversionAction: true
  },

  // ========== MEDIUM-PRIORITY TRACKABLE COMPONENTS ==========
  // Interactive elements that represent user engagement
  
  'button': {
    trackable: true,
    defaultPriority: 'medium',
    description: 'Standard button element',
    isConversionAction: false,
    aliases: ['btn'],
    highPriorityKeywords: ['buy', 'purchase', 'order', 'signup', 'sign-up', 'register', 'subscribe', 'contact', 'call', 'cta']
  },
  
  'link-button': {
    trackable: true,
    defaultPriority: 'medium',
    description: 'Button styled as a link',
    isConversionAction: false,
    highPriorityKeywords: ['buy', 'purchase', 'order', 'signup', 'sign-up', 'register', 'subscribe', 'contact', 'call', 'cta']
  },
  
  'social-button': {
    trackable: true,
    defaultPriority: 'medium',
    description: 'Social media integration button',
    isConversionAction: false
  },
  
  'modal-button': {
    trackable: true,
    defaultPriority: 'medium',
    description: 'Button that triggers a modal',
    isConversionAction: false
  },
  
  'input': {
    trackable: true,
    defaultPriority: 'medium',
    description: 'Form input field',
    isConversionAction: false,
    aliases: ['form-input', 'text-input']
  },
  
  'textarea': {
    trackable: true,
    defaultPriority: 'medium',
    description: 'Multi-line text input',
    isConversionAction: false,
    aliases: ['form-textarea']
  },
  
  'select': {
    trackable: true,
    defaultPriority: 'medium',
    description: 'Dropdown selection input',
    isConversionAction: false,
    aliases: ['form-select', 'dropdown']
  },

  // ========== LOW-PRIORITY TRACKABLE COMPONENTS ==========
  // Secondary interactions that may be useful for engagement analysis
  
  'link': {
    trackable: true,
    defaultPriority: 'low',
    description: 'Standard hyperlink',
    isConversionAction: false,
    aliases: ['a', 'anchor']
  },
  
  'accordion-button': {
    trackable: true,
    defaultPriority: 'low',
    description: 'Button that expands/collapses accordion content',
    isConversionAction: false
  },
  
  'tab-button': {
    trackable: true,
    defaultPriority: 'low',
    description: 'Button for tab navigation',
    isConversionAction: false
  },
  
  'checkbox': {
    trackable: true,
    defaultPriority: 'low',
    description: 'Checkbox input for boolean choices',
    isConversionAction: false
  },
  
  'radio': {
    trackable: true,
    defaultPriority: 'low',
    description: 'Radio button for single selection',
    isConversionAction: false
  },

  // ========== NON-TRACKABLE COMPONENTS ==========
  // These components should never be tracked as funnel steps
  
  'text': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Static text content',
    isConversionAction: false
  },
  
  'heading': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Text heading (h1, h2, etc.)',
    isConversionAction: false,
    aliases: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
  },
  
  'image': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Image element',
    isConversionAction: false,
    aliases: ['img', 'picture']
  },
  
  'video': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Video content',
    isConversionAction: false
  },
  
  'hero': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Hero section container',
    isConversionAction: false,
    aliases: ['hero-section', 'banner']
  },
  
  'section': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Generic section container',
    isConversionAction: false
  },
  
  'footer': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Page footer container',
    isConversionAction: false
  },
  
  'header': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Page header container',
    isConversionAction: false
  },
  
  'nav': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Navigation container',
    isConversionAction: false,
    aliases: ['navigation', 'navbar']
  },
  
  'divider': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Visual divider element',
    isConversionAction: false,
    aliases: ['hr', 'separator']
  },
  
  'quote': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Blockquote or testimonial',
    isConversionAction: false,
    aliases: ['blockquote', 'testimonial']
  },
  
  'map': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Map component',
    isConversionAction: false,
    aliases: ['google-map', 'location-map']
  },
  
  'swiper-container': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Swiper carousel container',
    isConversionAction: false
  },
  
  'swiper-slide': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Individual slide in a carousel',
    isConversionAction: false
  },
  
  'label': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Form label element',
    isConversionAction: false,
    aliases: ['form-label']
  },
  
  'wrapper': {
    trackable: false,
    defaultPriority: 'low',
    description: 'Generic wrapper container',
    isConversionAction: false,
    aliases: ['container', 'row', 'column', 'col']
  }
};

/**
 * Get configuration for a component type
 */
export function getComponentConfig(componentType: string): ComponentConfig | null {
  // Direct match
  if (COMPONENT_REGISTRY[componentType]) {
    return COMPONENT_REGISTRY[componentType];
  }
  
  // Check aliases
  for (const [type, config] of Object.entries(COMPONENT_REGISTRY)) {
    if (config.aliases?.includes(componentType)) {
      return config;
    }
  }
  
  return null;
}

/**
 * Check if a component type should be tracked
 */
export function isTrackableComponentType(componentType: string): boolean {
  const config = getComponentConfig(componentType);
  return config?.trackable ?? false;
}

/**
 * Get default priority for a component type
 */
export function getDefaultPriority(componentType: string, content?: string): 'high' | 'medium' | 'low' {
  const config = getComponentConfig(componentType);
  
  if (!config) {
    return 'low';
  }
  
  // Check for high-priority keywords in content
  if (config.highPriorityKeywords && content) {
    const lowercaseContent = content.toLowerCase();
    const hasHighPriorityKeyword = config.highPriorityKeywords.some(keyword => 
      lowercaseContent.includes(keyword.toLowerCase())
    );
    
    if (hasHighPriorityKeyword) {
      return 'high';
    }
  }
  
  // Return default priority, but upgrade conversion actions to high
  if (config.isConversionAction) {
    return 'high';
  }
  
  return config.defaultPriority;
}

/**
 * Get all trackable component types
 */
export function getTrackableComponentTypes(): string[] {
  const trackableTypes: string[] = [];
  
  for (const [type, config] of Object.entries(COMPONENT_REGISTRY)) {
    if (config.trackable) {
      trackableTypes.push(type);
      if (config.aliases) {
        trackableTypes.push(...config.aliases);
      }
    }
  }
  
  return trackableTypes;
}

/**
 * Get all non-trackable component types
 */
export function getNonTrackableComponentTypes(): string[] {
  const nonTrackableTypes: string[] = [];
  
  for (const [type, config] of Object.entries(COMPONENT_REGISTRY)) {
    if (!config.trackable) {
      nonTrackableTypes.push(type);
      if (config.aliases) {
        nonTrackableTypes.push(...config.aliases);
      }
    }
  }
  
  return nonTrackableTypes;
}

/**
 * Get high-priority component types
 */
export function getHighPriorityComponentTypes(): string[] {
  const highPriorityTypes: string[] = [];
  
  for (const [type, config] of Object.entries(COMPONENT_REGISTRY)) {
    if (config.trackable && config.defaultPriority === 'high') {
      highPriorityTypes.push(type);
      if (config.aliases) {
        highPriorityTypes.push(...config.aliases);
      }
    }
  }
  
  return highPriorityTypes;
}

/**
 * Validate that component registry is consistent
 */
export function validateComponentRegistry(): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];
  const allTypes = new Set<string>();
  
  // Check for duplicate types/aliases
  for (const [type, config] of Object.entries(COMPONENT_REGISTRY)) {
    if (allTypes.has(type)) {
      issues.push(`Duplicate component type: ${type}`);
    }
    allTypes.add(type);
    
    if (config.aliases) {
      for (const alias of config.aliases) {
        if (allTypes.has(alias)) {
          issues.push(`Duplicate alias: ${alias} (conflicts with ${type})`);
        }
        allTypes.add(alias);
      }
    }
  }
  
  // Validate trackable components have reasonable defaults
  for (const [type, config] of Object.entries(COMPONENT_REGISTRY)) {
    if (config.trackable) {
      if (!config.description) {
        issues.push(`Trackable component ${type} missing description`);
      }
      
      if (!['high', 'medium', 'low'].includes(config.defaultPriority)) {
        issues.push(`Invalid priority for ${type}: ${config.defaultPriority}`);
      }
    }
  }
  
  return {
    valid: issues.length === 0,
    issues
  };
}

/**
 * Generate a summary report of the component registry
 */
export function generateRegistryReport(): string {
  const trackable = getTrackableComponentTypes();
  const nonTrackable = getNonTrackableComponentTypes();
  const highPriority = getHighPriorityComponentTypes();
  
  let report = `📊 Component Registry Report\n\n`;
  
  report += `🎯 Trackable Components (${trackable.length}):\n`;
  for (const [type, config] of Object.entries(COMPONENT_REGISTRY)) {
    if (config.trackable) {
      const priority = config.defaultPriority.toUpperCase();
      const conversion = config.isConversionAction ? ' [CONVERSION]' : '';
      report += `  • ${type} - ${priority}${conversion}\n`;
      if (config.aliases && config.aliases.length > 0) {
        report += `    Aliases: ${config.aliases.join(', ')}\n`;
      }
    }
  }
  
  report += `\n❌ Non-Trackable Components (${nonTrackable.length}):\n`;
  for (const [type, config] of Object.entries(COMPONENT_REGISTRY)) {
    if (!config.trackable) {
      report += `  • ${type}\n`;
      if (config.aliases && config.aliases.length > 0) {
        report += `    Aliases: ${config.aliases.join(', ')}\n`;
      }
    }
  }
  
  const validation = validateComponentRegistry();
  if (!validation.valid) {
    report += `\n⚠️ Registry Issues:\n`;
    validation.issues.forEach(issue => {
      report += `  • ${issue}\n`;
    });
  }
  
  return report;
} 