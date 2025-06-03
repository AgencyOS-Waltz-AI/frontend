import { Component, Editor } from 'grapesjs';

/**
 * Generate a unique tracking ID for a component
 */
export function generateTrackingId(componentType: string, prefix: string): string {
  const timestamp = Date.now().toString(36);
  const randomId = Math.random().toString(36).substring(2, 5);
  return `${prefix}-${componentType}-${timestamp}-${randomId}`;
}

/**
 * Check if a component is actionable and should be tracked
 */
export function isActionableComponent(component: Component, trackableTypes: string[]): boolean {
  const componentType = component.get('type');
  const tagName = component.get('tagName')?.toLowerCase();
  const attributes = component.getAttributes();
  
  // Check by component type
  if (componentType && trackableTypes.includes(componentType)) {
    return true;
  }
  
  // Check by tag name
  if (tagName && trackableTypes.includes(tagName)) {
    return true;
  }
  
  // Check for specific actionable elements
  const actionableElements = ['button', 'input', 'form', 'a', 'textarea', 'select'];
  if (tagName && actionableElements.includes(tagName)) {
    return true;
  }
  
  // Check for role attributes that indicate actionable elements
  const role = attributes.role;
  if (role && ['button', 'link', 'menuitem', 'tab'].includes(role)) {
    return true;
  }
  
  // Check for data attributes that indicate tracking
  if (attributes['data-track'] || attributes['data-funnel-step']) {
    return true;
  }
  
  return false;
}

/**
 * Generate a meaningful funnel step name based on component content and context
 */
export function getFunnelStepName(component: Component, componentType: string): string {
  // Try to extract meaningful text from the component
  const content = extractComponentText(component);
  
  if (content) {
    // Clean and format the content
    const cleanContent = content
      .replace(/[^\w\s]/g, '') // Remove special characters
      .trim()
      .substring(0, 30); // Limit length
    
    if (cleanContent) {
      return formatStepName(cleanContent, componentType);
    }
  }
  
  // Try to get name from attributes
  const attributes = component.getAttributes();
  if (attributes.title) {
    return formatStepName(attributes.title, componentType);
  }
  
  if (attributes.placeholder) {
    return formatStepName(attributes.placeholder, componentType);
  }
  
  if (attributes['aria-label']) {
    return formatStepName(attributes['aria-label'], componentType);
  }
  
  // Try to derive from component structure
  const contextualName = getContextualName(component, componentType);
  if (contextualName) {
    return contextualName;
  }
  
  // Fallback to type-based naming
  return getDefaultStepName(componentType);
}

/**
 * Extract text content from a component
 */
function extractComponentText(component: Component): string {
  // Get direct text content
  const content = component.get('content');
  if (typeof content === 'string') {
    const textContent = content.replace(/<[^>]*>/g, '').trim();
    if (textContent) return textContent;
  }
  
  // Look for text in child components
  const children = component.components();
  for (const child of children) {
    const childText = extractComponentText(child);
    if (childText) return childText;
  }
  
  return '';
}

/**
 * Format a step name consistently
 */
function formatStepName(text: string, componentType: string): string {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  const words = cleaned.split(' ');
  
  // Capitalize first letter of each word
  const formatted = words
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
  
  // Add component type context if not obvious
  if (!formatted.toLowerCase().includes(componentType.toLowerCase())) {
    const typeMap: Record<string, string> = {
      'button': 'Button',
      'link-button': 'Button',
      'input': 'Input',
      'form': 'Form',
      'link': 'Link'
    };
    
    const typeSuffix = typeMap[componentType] || componentType;
    return `${formatted} ${typeSuffix}`;
  }
  
  return formatted;
}

/**
 * Get contextual name based on component position and parent
 */
function getContextualName(component: Component, componentType: string): string {
  const parent = component.parent();
  if (!parent) return '';
  
  // Try to derive context from parent classes or attributes
  const parentClasses = parent.getClasses();
  const parentAttributes = parent.getAttributes();
  
  // Check for section context
  const sectionClasses = ['hero', 'header', 'footer', 'navigation', 'sidebar', 'main'];
  const foundSection = parentClasses.find((cls: string) => 
    sectionClasses.some(section => cls.toLowerCase().includes(section))
  );
  
  if (foundSection) {
    const sectionName = foundSection.charAt(0).toUpperCase() + foundSection.slice(1);
    return `${sectionName} ${getDefaultStepName(componentType)}`;
  }
  
  // Check for data attributes that provide context
  if (parentAttributes['data-section-name']) {
    return `${parentAttributes['data-section-name']} ${getDefaultStepName(componentType)}`;
  }
  
  return '';
}

/**
 * Get default step name based on component type
 */
function getDefaultStepName(componentType: string): string {
  const defaultNames: Record<string, string> = {
    'button': 'Button',
    'link-button': 'Call to Action',
    'social-button': 'Social Button',
    'modal-button': 'Modal Button',
    'accordion-button': 'Accordion Button',
    'input': 'Input Field',
    'form': 'Form',
    'custom-form': 'Contact Form',
    'link': 'Link',
    'a': 'Link'
  };
  
  return defaultNames[componentType] || 'Interactive Element';
}

/**
 * Validate if a step ID is unique within the editor
 */
export function isStepIdUnique(stepId: string, component: Component, editor?: Editor): boolean {
  // If no editor provided, we can't validate uniqueness properly
  if (!editor) return true;
  
  const wrapper = editor.DomComponents.getWrapper();
  if (!wrapper) return true;
  
  const allComponents = wrapper.find('*');
  const duplicates = allComponents.filter((comp: Component) => {
    const attrs = comp.getAttributes();
    return attrs['data-funnel-step-id'] === stepId && comp.getId() !== component.getId();
  });
  
  return duplicates.length === 0;
}

/**
 * Generate section name based on content and position
 */
export function generateSectionName(component: Component): string {
  const classes = component.getClasses();
  const attributes = component.getAttributes();
  
  // Check for existing name
  if (attributes['data-section-name']) {
    return attributes['data-section-name'];
  }
  
  // Check for meaningful classes
  const meaningfulClasses = ['hero', 'header', 'footer', 'features', 'testimonials', 'contact', 'about'];
  const foundClass = classes.find((cls: string) => 
    meaningfulClasses.some(meaningful => cls.toLowerCase().includes(meaningful))
  );
  
  if (foundClass) {
    return foundClass.charAt(0).toUpperCase() + foundClass.slice(1);
  }
  
  // Try to extract from content
  const text = extractComponentText(component);
  if (text) {
    const words = text.split(' ').slice(0, 2);
    const name = words.map(word => 
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join(' ');
    
    if (name.length > 2) {
      return name;
    }
  }
  
  // Get position-based name
  const parent = component.parent();
  if (parent) {
    const siblings = parent.components();
    const index = siblings.indexOf(component);
    return `Section ${index + 1}`;
  }
  
  return 'Unknown Section';
}

/**
 * Check if component has proper tracking attributes
 */
export function hasProperTrackingAttributes(component: Component): {
  hasStepId: boolean;
  hasStepName: boolean;
  hasParentSection: boolean;
  warnings: string[];
} {
  const attributes = component.getAttributes();
  const warnings: string[] = [];
  
  const hasStepId = Boolean(attributes['data-funnel-step-id']);
  const hasStepName = Boolean(attributes['data-funnel-step-name']);
  
  if (!hasStepId) {
    warnings.push('Missing funnel step ID');
  }
  
  if (!hasStepName) {
    warnings.push('Missing funnel step name');
  }
  
  // Check parent section
  let hasParentSection = false;
  let parent = component.parent();
  while (parent) {
    const parentAttrs = parent.getAttributes();
    if (parentAttrs['data-section-name'] || parentAttrs['data-section-id']) {
      hasParentSection = true;
      break;
    }
    parent = parent.parent();
  }
  
  if (!hasParentSection) {
    warnings.push('No parent section with tracking attributes found');
  }
  
  return {
    hasStepId,
    hasStepName, 
    hasParentSection,
    warnings
  };
}

/**
 * Clean up tracking attributes for consistent formatting
 */
export function cleanupTrackingAttributes(component: Component): void {
  const attributes = component.getAttributes();
  const updates: Record<string, string> = {};
  
  // Clean step ID
  if (attributes['data-funnel-step-id']) {
    const cleanId = attributes['data-funnel-step-id']
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
    
    if (cleanId !== attributes['data-funnel-step-id']) {
      updates['data-funnel-step-id'] = cleanId;
    }
  }
  
  // Clean step name
  if (attributes['data-funnel-step-name']) {
    const cleanName = attributes['data-funnel-step-name']
      .trim()
      .replace(/\s+/g, ' ');
    
    if (cleanName !== attributes['data-funnel-step-name']) {
      updates['data-funnel-step-name'] = cleanName;
    }
  }
  
  // Apply updates if any
  if (Object.keys(updates).length > 0) {
    component.addAttributes(updates);
  }
} 