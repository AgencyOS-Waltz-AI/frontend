type MatomoTrackingArray = (string | number)[];

interface Window {
  _paq?: MatomoTrackingArray[];
  pageYOffset?: number;
}

declare const window: Window;

/**
 * Initialize funnel tracking for the current page
 */
export function initializeFunnelTracking(): void {
  // Ensure Matomo is available
  if (typeof window === 'undefined' || !window._paq) {
    console.warn('Matomo (_paq) not found. Funnel tracking will not work.');
    return;
  }

  console.log('🎯 Initializing client-side funnel tracking...');

  // Track clicks on trackable elements
  document.addEventListener('click', handleFunnelClick, true);
  
  // Track form submissions
  document.addEventListener('submit', handleFunnelFormSubmit, true);
  
  // Track input focus (engagement)
  document.addEventListener('focus', handleFunnelInputFocus, true);
  
  // Track input completion (blur with value)
  document.addEventListener('blur', handleFunnelInputComplete, true);

  console.log('✅ Funnel tracking initialized successfully');
}

function handleFunnelClick(event: Event): void {
  const target = event.target as HTMLElement;
  if (!target) return;

  const funnelStepId = target.getAttribute('data-funnel-step-id');
  const funnelStepName = target.getAttribute('data-funnel-step-name');

  if (funnelStepId && funnelStepName) {
    const priority = target.getAttribute('data-funnel-priority') || 'medium';
    
    console.log(`🎯 Funnel Step Click: ${funnelStepName} (${funnelStepId})`);
    
    window._paq?.push([
      'trackEvent', 
      'Funnel', 
      'Step Click', 
      funnelStepName,
      getPriorityValue(priority)
    ]);

    // Also track detailed context
    trackElementContext(target, 'click');
  }
}

function handleFunnelFormSubmit(event: Event): void {
  const target = event.target as HTMLElement;
  if (!target) return;

  const funnelStepId = target.getAttribute('data-funnel-step-id');
  const funnelStepName = target.getAttribute('data-funnel-step-name');

  if (funnelStepId && funnelStepName) {
    console.log(`📝 Funnel Form Submit: ${funnelStepName} (${funnelStepId})`);
    
    window._paq?.push([
      'trackEvent', 
      'Funnel', 
      'Form Submit', 
      funnelStepName,
      100 // High priority for conversions
    ]);

    // Track form completion details
    const formData = new FormData(target as HTMLFormElement);
    const fieldsCompleted = Array.from(formData.keys()).length;
    
    window._paq?.push([
      'trackEvent', 
      'Funnel', 
      'Form Fields Completed', 
      funnelStepName,
      fieldsCompleted
    ]);
  }
}

function handleFunnelInputFocus(event: Event): void {
  const target = event.target as HTMLElement;
  if (!target || !isInputElement(target)) return;

  const funnelStepId = target.getAttribute('data-funnel-step-id');
  const funnelStepName = target.getAttribute('data-funnel-step-name');

  if (funnelStepId && funnelStepName) {
    console.log(`🎯 Funnel Input Focus: ${funnelStepName} (${funnelStepId})`);
    
    window._paq?.push([
      'trackEvent', 
      'Funnel', 
      'Input Focus', 
      funnelStepName,
      50 // Medium priority for engagement
    ]);
  }
}

function handleFunnelInputComplete(event: Event): void {
  const target = event.target as HTMLInputElement;
  if (!target || !isInputElement(target)) return;

  const funnelStepId = target.getAttribute('data-funnel-step-id');
  const funnelStepName = target.getAttribute('data-funnel-step-name');

  if (funnelStepId && funnelStepName && target.value.trim()) {
    console.log(`✅ Funnel Input Complete: ${funnelStepName} (${funnelStepId})`);
    
    window._paq?.push([
      'trackEvent', 
      'Funnel', 
      'Input Complete', 
      funnelStepName,
      75 // High priority for completion
    ]);
  }
}

function trackElementContext(element: HTMLElement, action: string): void {
  // Get parent section context
  const parentSection = element.closest('[data-section-name], [data-section-id]');
  const sectionName = parentSection?.getAttribute('data-section-name') || 
                     parentSection?.getAttribute('data-section-id') || 
                     'Unknown Section';

  // Track section context
  window._paq?.push([
    'trackEvent', 
    'Funnel Context', 
    'Section Interaction', 
    sectionName
  ]);

  // Track element type
  const elementType = element.tagName.toLowerCase();
  window._paq?.push([
    'trackEvent', 
    'Funnel Context', 
    'Element Type', 
    elementType
  ]);

  // Track viewport position for heat mapping
  const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || 0;
  const totalHeight = document.documentElement.scrollHeight;
  const scrollPercentage = Math.round((scrollPosition / totalHeight) * 100);
  
  window._paq?.push([
    'trackEvent', 
    'Funnel Context', 
    'Scroll Position', 
    `${scrollPercentage}%`,
    scrollPercentage
  ]);
}

function isInputElement(element: HTMLElement): boolean {
  const inputTypes = ['input', 'textarea', 'select'];
  return inputTypes.includes(element.tagName.toLowerCase());
}

function getPriorityValue(priority: string): number {
  switch (priority.toLowerCase()) {
    case 'high': return 100;
    case 'medium': return 50;
    case 'low': return 25;
    default: return 50;
  }
}

/**
 * Get all trackable elements on the current page
 */
export function getTrackableElements(): NodeListOf<Element> {
  return document.querySelectorAll('[data-funnel-step-id]');
}

/**
 * Validate that all trackable elements have required attributes
 */
export function validateFunnelTracking(): {
  valid: Element[];
  invalid: { element: Element; issues: string[] }[];
} {
  const elements = getTrackableElements();
  const valid: Element[] = [];
  const invalid: { element: Element; issues: string[] }[] = [];

  Array.from(elements).forEach((element: Element) => {
    const issues: string[] = [];
    
    if (!element.getAttribute('data-funnel-step-id')) {
      issues.push('Missing data-funnel-step-id');
    }
    
    if (!element.getAttribute('data-funnel-step-name')) {
      issues.push('Missing data-funnel-step-name');
    }

    if (issues.length > 0) {
      invalid.push({ element, issues });
    } else {
      valid.push(element);
    }
  });

  return { valid, invalid };
}

/**
 * Generate a report of funnel tracking status
 */
export function generateTrackingReport(): string {
  const validation = validateFunnelTracking();
  const total = validation.valid.length + validation.invalid.length;
  
  let report = `📊 Funnel Tracking Report\n`;
  report += `========================\n`;
  report += `Total trackable elements: ${total}\n`;
  report += `Valid elements: ${validation.valid.length}\n`;
  report += `Invalid elements: ${validation.invalid.length}\n`;
  
  if (validation.invalid.length > 0) {
    report += `\n❌ Issues found:\n`;
    validation.invalid.forEach((item, index) => {
      report += `${index + 1}. ${item.element.tagName}: ${item.issues.join(', ')}\n`;
    });
  }
  
  if (validation.valid.length > 0) {
    report += `\n✅ Valid tracking elements:\n`;
    validation.valid.forEach((element, index) => {
      const name = element.getAttribute('data-funnel-step-name');
      const id = element.getAttribute('data-funnel-step-id');
      report += `${index + 1}. ${name} (${id})\n`;
    });
  }
  
  return report;
}

// Auto-initialize if this script is loaded directly
if (typeof window !== 'undefined' && document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeFunnelTracking);
} else if (typeof window !== 'undefined') {
  initializeFunnelTracking();
} 