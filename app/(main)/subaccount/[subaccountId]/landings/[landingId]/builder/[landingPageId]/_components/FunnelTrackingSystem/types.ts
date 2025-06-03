import { Component } from 'grapesjs';

/**
 * Configuration interface for the funnel tracking system
 */
export interface FunnelTrackingConfig {
  /** Automatically assign IDs and names to actionable components */
  autoAssignIds: boolean;
  
  /** Show warnings for system issues and unregistered components */
  warnOnMissingIds: boolean;
  
  /** Array of component types that should be tracked */
  trackableTypes: string[];
  
  /** Array of component types to exclude from tracking */
  excludeTypes: string[];
  
  /** Prefix for funnel step IDs */
  funnelStepPrefix: string;
  
  /** Prefix for section IDs */
  sectionPrefix: string;
}

/**
 * Interface for a trackable component
 */
export interface TrackableComponent {
  /** Unique component ID */
  id: string;
  
  /** Component type (button, input, form, etc.) */
  type: string;
  
  /** Funnel step ID for tracking */
  stepId?: string;
  
  /** Human-readable funnel step name */
  stepName?: string;
  
  /** Priority level for funnel tracking */
  priority: 'high' | 'medium' | 'low';
  
  /** Reference to the GrapesJS component */
  component: Component;
  
  /** Timestamp when component was registered */
  registeredAt: Date;
}

/**
 * Interface for funnel step configuration
 */
export interface FunnelStep {
  /** Display name of the step */
  name: string;
  
  /** Unique identifier for tracking */
  stepId: string;
  
  /** Priority level */
  priority: 'high' | 'medium' | 'low';
  
  /** Order in the funnel */
  order: number;
  
  /** Whether this step is required for funnel completion */
  required: boolean;
}

/**
 * Matomo funnel configuration export format
 */
export interface MatomoFunnelConfig {
  /** Name of the funnel */
  funnelName: string;
  
  /** Array of funnel steps */
  steps: MatomoFunnelStep[];
}

/**
 * Individual Matomo funnel step configuration
 */
export interface MatomoFunnelStep {
  /** Step name */
  name: string;
  
  /** Pattern to match for this step */
  pattern: string;
  
  /** Type of pattern matching */
  pattern_type: 'eventname_contains' | 'eventname_exact' | 'url_contains';
  
  /** Condition for matching */
  condition: 'contains' | 'equals' | 'not_contains';
  
  /** What to compare against */
  comparison: 'Event Name' | 'Page URL' | 'Event Action';
  
  /** Whether this step is required (1) or optional (0) */
  required: '0' | '1';
  
  /** Order of the step in the funnel */
  step_order: number;
}

/**
 * Warning types for funnel tracking issues
 */
export type FunnelWarningType = 
  | 'missing_section_id'
  | 'unregistered_component'
  | 'duplicate_step_id'
  | 'invalid_priority';

/**
 * Funnel tracking warning interface
 */
export interface FunnelWarning {
  /** Type of warning */
  type: FunnelWarningType;
  
  /** Warning message */
  message: string;
  
  /** Component that triggered the warning */
  componentId?: string;
  
  /** Severity level */
  severity: 'error' | 'warning' | 'info';
  
  /** Timestamp when warning was generated */
  timestamp: Date;
} 