import { Editor, Component } from 'grapesjs'
import {
  generateTrackingId,
  isActionableComponent,
  getFunnelStepName
} from './utils'
import { TrackableComponent, FunnelTrackingConfig } from './types'
import {
  getTrackableComponentTypes,
  getNonTrackableComponentTypes,
  getDefaultPriority,
  isTrackableComponentType,
  getComponentConfig,
  generateRegistryReport
} from './componentRegistry'

export class FunnelTrackingSystem {
  private editor: Editor
  private config: FunnelTrackingConfig
  private trackableComponents: Map<string, TrackableComponent> = new Map()
  private warnings: string[] = []

  constructor(editor: Editor, config: Partial<FunnelTrackingConfig> = {}) {
    this.editor = editor

    // Use component registry to get default trackable types
    const defaultTrackableTypes = getTrackableComponentTypes()
    const defaultExcludeTypes = getNonTrackableComponentTypes()

    this.config = {
      autoAssignIds: true,
      warnOnMissingIds: true,
      trackableTypes: defaultTrackableTypes,
      excludeTypes: defaultExcludeTypes,
      funnelStepPrefix: 'funnel-step',
      sectionPrefix: 'section',
      ...config
    }

    this.initialize()
  }

  /**
   * Initialize the funnel tracking system
   */
  private initialize(): void {
    this.setupComponentListeners()
    this.setupBuilderWarnings()
    this.scanExistingComponents()

    // console.log('🎯 Funnel Tracking System initialized')
    // console.log(`📊 Trackable types: ${this.config.trackableTypes.length}`)
    // console.log(`❌ Excluded types: ${this.config.excludeTypes.length}`)
  }

  /**
   * Set up event listeners for component changes
   */
  private setupComponentListeners(): void {
    // Listen for new components being added
    this.editor.on('component:add', (component: Component) => {
      if (this.isComponentTrackable(component)) {
        this.processActionableComponent(component)
      }
    })

    // Listen for components being updated
    this.editor.on('component:update', (component: Component) => {
      if (this.isComponentTrackable(component)) {
        this.validateComponent(component)
      }
    })

    // Listen for components being selected (for warnings)
    this.editor.on('component:selected', (component: Component) => {
      if (this.isComponentTrackable(component)) {
        this.checkComponentWarnings(component)
      }
    })

    // Listen for block drag start to capture component type
    this.editor.on('block:drag:start', block => {
      const blockId = block.get('id')
      if (isTrackableComponentType(blockId)) {
        // console.log(`🎯 Dragging trackable component: ${blockId}`)
      }
    })
  }

  /**
   * Enhanced component trackability check using registry
   */
  private isComponentTrackable(component: Component): boolean {
    const componentType = component.get('type')
    const tagName = component.get('tagName')?.toLowerCase()

    // Check using component registry first
    if (componentType && isTrackableComponentType(componentType)) {
      return true
    }

    if (tagName && isTrackableComponentType(tagName)) {
      return true
    }

    // Fallback to legacy check
    return isActionableComponent(component, this.config.trackableTypes)
  }

  /**
   * Process an actionable component when added
   */
  private processActionableComponent(component: Component): void {
    const componentType =
      component.get('type') || component.get('tagName')?.toLowerCase()
    const componentId = component.getId()

    // console.log(`🎯 Processing actionable component: ${componentType}`)

    // Auto-assign tracking attributes if enabled
    if (this.config.autoAssignIds) {
      this.autoAssignTrackingAttributes(component)
    }

    // Register the component
    this.registerTrackableComponent(component)

    // Ensure parent section has proper tracking attributes
    this.ensureParentSectionTracking(component)

    // Add editor traits for manual configuration
    this.addTrackingTraits(component)
  }

  /**
   * Auto-assign tracking attributes to components with registry-based priority
   */
  private autoAssignTrackingAttributes(component: Component): void {
    const attributes = component.getAttributes()
    const componentType =
      component.get('type') ||
      component.get('tagName')?.toLowerCase() ||
      'unknown'
    const content = this.extractTextContent(component)

    // Generate unique tracking ID if not present
    if (!attributes['data-funnel-step-id']) {
      const trackingId = generateTrackingId(
        componentType,
        this.config.funnelStepPrefix
      )
      component.addAttributes({ 'data-funnel-step-id': trackingId })
      // console.log(`📊 Auto-assigned tracking ID: ${trackingId}`)
    }

    // Generate funnel step name if not present
    if (!attributes['data-funnel-step-name']) {
      const stepName = getFunnelStepName(component, componentType)
      component.addAttributes({ 'data-funnel-step-name': stepName })
      // console.log(`📊 Auto-assigned step name: ${stepName}`)
    }

    // Auto-assign priority using component registry
    if (!attributes['data-funnel-priority']) {
      const priority = getDefaultPriority(componentType, content)
      component.addAttributes({ 'data-funnel-priority': priority })
      // console.log(`⭐ Auto-assigned priority: ${priority}`)
    }

    // Add role for accessibility and tracking
    if (!attributes['role'] && componentType === 'button') {
      component.addAttributes({ role: 'button' })
    }

    // Add tracking class for easy identification
    const currentClasses = component.getClasses()
    if (!currentClasses.includes('funnel-trackable')) {
      component.addClass('funnel-trackable')
    }

    // Add component config info as data attribute for debugging
    const config = getComponentConfig(componentType)
    if (config) {
      component.addAttributes({
        'data-funnel-config': JSON.stringify({
          trackable: config.trackable,
          priority: config.defaultPriority,
          conversion: config.isConversionAction
        })
      })
    }
  }

  /**
   * Ensure parent section has proper tracking attributes
   */
  private ensureParentSectionTracking(component: Component): void {
    const parent = component.parent()
    if (!parent) return

    // Find the closest section-level parent
    let sectionParent: Component | undefined = parent
    while (sectionParent && !this.isSectionComponent(sectionParent)) {
      sectionParent = sectionParent.parent()
      if (!sectionParent) break
    }

    if (sectionParent && this.isSectionComponent(sectionParent)) {
      const sectionAttributes = sectionParent.getAttributes()

      // Add section tracking attributes
      if (!sectionAttributes['data-section-id']) {
        const sectionId = generateTrackingId(
          'section',
          this.config.sectionPrefix
        )
        sectionParent.addAttributes({ 'data-section-id': sectionId })
        // console.log(`🏷️ Auto-assigned section ID: ${sectionId}`)
      }

      if (!sectionAttributes['data-section-name']) {
        const sectionName = this.generateSectionName(sectionParent)
        sectionParent.addAttributes({ 'data-section-name': sectionName })
        // console.log(`🏷️ Auto-assigned section name: ${sectionName}`)
      }
    }
  }

  /**
   * Check if a component is a section-level component
   */
  private isSectionComponent(component: Component): boolean {
    const tagName = component.get('tagName')?.toLowerCase()
    const classes = component.getClasses()

    return (
      tagName === 'section' ||
      (tagName === 'div' &&
        (classes.includes('section') ||
          classes.includes('container') ||
          classes.includes('hero') ||
          classes.includes('footer') ||
          classes.includes('header')))
    )
  }

  /**
   * Generate a meaningful section name
   */
  private generateSectionName(sectionComponent: Component): string {
    const classes = sectionComponent.getClasses()
    const existingName = sectionComponent.getAttributes()['data-section-name']

    if (existingName) return existingName

    // Try to derive name from classes
    const meaningfulClasses = [
      'hero',
      'header',
      'footer',
      'features',
      'testimonials',
      'contact'
    ]
    const foundClass = classes.find((cls: string) =>
      meaningfulClasses.includes(cls.toLowerCase())
    )

    if (foundClass) {
      return foundClass.charAt(0).toUpperCase() + foundClass.slice(1)
    }

    // Try to derive from content
    const textContent = this.extractTextContent(sectionComponent)
    if (textContent) {
      const words = textContent.split(' ').slice(0, 2).join(' ')
      return words.charAt(0).toUpperCase() + words.slice(1)
    }

    // Fallback to position-based naming
    const parent = sectionComponent.parent()
    if (parent) {
      const siblings = parent.components()
      const index = siblings.indexOf(sectionComponent)
      return `Section ${index + 1}`
    }

    return 'Unknown Section'
  }

  /**
   * Extract text content from a component
   */
  private extractTextContent(component: Component): string {
    const content = component.get('content')
    if (typeof content === 'string') {
      return content
        .replace(/<[^>]*>/g, '')
        .trim()
        .substring(0, 50)
    }

    // Look for text in child components
    const children = component.components()
    for (const child of children) {
      const childContent = this.extractTextContent(child)
      if (childContent) return childContent
    }

    return ''
  }

  /**
   * Add tracking traits to component for manual configuration
   */
  private addTrackingTraits(component: Component): void {
    const existingTraits = component.getTraits()
    const hasTrackingTraits = existingTraits.some(
      trait =>
        trait.get('name')?.startsWith('funnel-') ||
        trait.get('name')?.startsWith('tracking-')
    )

    if (!hasTrackingTraits) {
      component.addTrait([
        {
          type: 'text',
          name: 'data-funnel-step-id',
          label: '🎯 Funnel Step ID',
          changeProp: true,
          placeholder: 'e.g., cta-hero-button'
        },
        {
          type: 'text',
          name: 'data-funnel-step-name',
          label: '📊 Funnel Step Name',
          changeProp: true,
          placeholder: 'e.g., Sign Up Button'
        },
        {
          type: 'select',
          name: 'data-funnel-priority',
          label: '⭐ Funnel Priority',
          options: [
            { id: 'high', name: 'High Priority' },
            { id: 'medium', name: 'Medium Priority' },
            { id: 'low', name: 'Low Priority' }
          ],
          changeProp: true
        }
      ])
    }
  }

  /**
   * Register a trackable component
   */
  private registerTrackableComponent(component: Component): void {
    const componentId = component.getId()
    const componentType =
      component.get('type') ||
      component.get('tagName')?.toLowerCase() ||
      'unknown'
    const attributes = component.getAttributes()

    const trackableComponent: TrackableComponent = {
      id: componentId,
      type: componentType,
      stepId: attributes['data-funnel-step-id'],
      stepName: attributes['data-funnel-step-name'],
      priority:
        (attributes['data-funnel-priority'] as 'high' | 'medium' | 'low') ||
        'medium',
      component,
      registeredAt: new Date()
    }

    this.trackableComponents.set(componentId, trackableComponent)
    // console.log(
    //   `Registered trackable component: ${componentType} (${componentId})`
    // )
  }

  /**
   * Validate a component for tracking requirements
   */
  private validateComponent(component: Component): void {
    const attributes = component.getAttributes()
    const componentType =
      component.get('type') ||
      component.get('tagName')?.toLowerCase() ||
      'unknown'
    const warnings: string[] = []

    // Only check parent section tracking since step ID and name are auto-assigned
    const parentSection = this.findParentSection(component)
    if (parentSection) {
      const sectionAttrs = parentSection.getAttributes()
      if (
        !sectionAttrs['data-section-name'] &&
        !sectionAttrs['data-section-id']
      ) {
        warnings.push(
          `Parent section missing tracking attributes for ${componentType}`
        )
      }
    }

    if (warnings.length > 0 && this.config.warnOnMissingIds) {
      this.addWarnings(warnings)
    }
  }

  /**
   * Find parent section of a component
   */
  private findParentSection(component: Component): Component | null {
    let parent = component.parent()
    while (parent) {
      if (this.isSectionComponent(parent)) {
        return parent
      }
      parent = parent.parent()
    }
    return null
  }

  /**
   * Check and display warnings for a component
   */
  private checkComponentWarnings(component: Component): void {
    this.validateComponent(component)
    if (this.warnings.length > 0) {
      this.displayWarnings()
    }
  }

  /**
   * Add warnings to the system
   */
  private addWarnings(warnings: string[]): void {
    this.warnings.push(...warnings)
  }

  /**
   * Display warnings in the editor
   */
  private displayWarnings(): void {
    if (this.warnings.length === 0) return

    const warningHtml = `
      <div style="padding: 20px; background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 4px;">
        <h4 style="margin: 0 0 10px 0; color: #856404;">⚠️ Funnel Tracking Warnings</h4>
        <ul style="margin: 0; padding-left: 20px;">
          ${this.warnings.map(warning => `<li style="color: #856404;">${warning}</li>`).join('')}
        </ul>
        <div style="margin-top: 15px;">
          <button onclick="this.parentElement.parentElement.style.display='none'" 
                  style="background: #ffc107; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer;">
            Dismiss
          </button>
        </div>
      </div>
    `

    // Show warnings in editor modal or panel
    if (this.editor.Modal) {
      this.editor.Modal.setTitle('Funnel Tracking System')
        .setContent(warningHtml)
        .open()
    }

    // Clear warnings after displaying
    this.warnings = []
  }

  /**
   * Setup builder-side warnings panel
   */
  private setupBuilderWarnings(): void {
    // Add warning panel button to editor
    this.editor.Panels.addButton('options', {
      id: 'funnel-warnings',
      className: 'fa fa-exclamation-triangle',
      command: 'show-funnel-warnings',
      attributes: { title: 'Show Funnel Tracking Warnings' }
    })

    // Add command to show warnings
    this.editor.Commands.add('show-funnel-warnings', {
      run: () => {
        const warningsInfo = this.generateWarningsReport()
        this.editor.Modal.setTitle('🎯 Funnel Tracking Report')
          .setContent(warningsInfo)
          .open()
      }
    })
  }

  /**
   * Generate a comprehensive warnings report
   */
  private generateWarningsReport(): string {
    const components = Array.from(this.trackableComponents.values())
    const warnings: string[] = []
    const suggestions: string[] = []

    // Check for unregistered actionable components
    const wrapper = this.editor.DomComponents.getWrapper()
    if (wrapper) {
      const allComponents = wrapper.find('*')
      allComponents.forEach(comp => {
        if (this.isComponentTrackable(comp)) {
          const compId = comp.getId()
          if (!this.trackableComponents.has(compId)) {
            const componentType =
              comp.get('type') || comp.get('tagName')?.toLowerCase()
            warnings.push(
              `Unregistered trackable component: ${componentType} (${compId})`
            )
          }
        }
      })
    }

    // Check for components that might be incorrectly tracked
    components.forEach(comp => {
      const componentType = comp.type
      const config = getComponentConfig(componentType)

      if (config && !config.trackable) {
        warnings.push(
          `Component ${componentType} is tracked but registry marks it as non-trackable`
        )
      }
    })

    // Generate suggestions based on component analysis
    const highPriorityComponents = components.filter(c => c.priority === 'high')
    const conversionComponents = components.filter(c => {
      const config = getComponentConfig(c.type)
      return config?.isConversionAction
    })

    if (components.length === 0) {
      suggestions.push(
        '🚨 No trackable components found. Add buttons or forms to enable funnel tracking.'
      )
    } else if (conversionComponents.length === 0) {
      suggestions.push(
        '⚠️ No conversion components found. Consider adding forms for lead capture.'
      )
    } else if (components.length > 0 && warnings.length === 0) {
      suggestions.push(
        '✅ All components are properly configured for funnel tracking!'
      )
    }

    if (highPriorityComponents.length > 10) {
      suggestions.push(
        '💡 Consider reducing high-priority components for better funnel focus.'
      )
    }

    // Generate component registry report
    const registryReport = generateRegistryReport()

    return `
      <div style="padding: 20px; max-height: 500px; overflow-y: auto;">
        <h3>🎯 Funnel Tracking System Report</h3>
        
        <!-- Component Summary -->
        <div style="background: #f8f9fa; padding: 15px; border-radius: 5px; margin-bottom: 15px;">
          <h4>📊 Component Summary</h4>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px;">
            <div><strong>Total:</strong> ${components.length}</div>
            <div><strong>High Priority:</strong> ${highPriorityComponents.length}</div>
            <div><strong>Conversion:</strong> ${conversionComponents.length}</div>
            <div><strong>Warnings:</strong> ${warnings.length}</div>
          </div>
        </div>
        
        ${
          warnings.length > 0
            ? `
          <div style="background: #fff3cd; padding: 15px; border: 1px solid #ffeaa7; border-radius: 5px; margin-bottom: 15px;">
            <h4 style="color: #856404;">⚠️ Issues Found (${warnings.length})</h4>
            <ul style="margin: 5px 0; padding-left: 20px;">
              ${warnings.map(warning => `<li style="color: #856404;">${warning}</li>`).join('')}
            </ul>
          </div>
        `
            : ''
        }
        
        ${
          suggestions.length > 0
            ? `
          <div style="background: #d1edff; padding: 15px; border: 1px solid #bee5eb; border-radius: 5px; margin-bottom: 15px;">
            <h4 style="color: #0c5460;">💡 Suggestions</h4>
            <ul style="margin: 5px 0; padding-left: 20px;">
              ${suggestions.map(suggestion => `<li style="color: #0c5460;">${suggestion}</li>`).join('')}
            </ul>
          </div>
        `
            : ''
        }
        
        <!-- Registered Components Table -->
        <div style="margin-bottom: 20px;">
          <h4>🎯 Registered Trackable Components</h4>
          ${
            components.length > 0
              ? `
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <thead>
                <tr style="background: #f8f9fa;">
                  <th style="border: 1px solid #dee2e6; padding: 8px; text-align: left;">Type</th>
                  <th style="border: 1px solid #dee2e6; padding: 8px; text-align: left;">Step ID</th>
                  <th style="border: 1px solid #dee2e6; padding: 8px; text-align: left;">Step Name</th>
                  <th style="border: 1px solid #dee2e6; padding: 8px; text-align: left;">Priority</th>
                  <th style="border: 1px solid #dee2e6; padding: 8px; text-align: left;">Status</th>
                </tr>
              </thead>
              <tbody>
                ${components
                  .map(comp => {
                    const config = getComponentConfig(comp.type)
                    const isValid = comp.stepId && comp.stepName
                    const isConversion = config?.isConversionAction

                    return `
                    <tr>
                      <td style="border: 1px solid #dee2e6; padding: 8px;">
                        ${comp.type}
                        ${isConversion ? ' <span style="background: #28a745; color: white; padding: 2px 4px; border-radius: 3px; font-size: 10px;">CONV</span>' : ''}
                      </td>
                      <td style="border: 1px solid #dee2e6; padding: 8px; font-family: monospace; font-size: 12px;">
                        ${comp.stepId || '<span style="color: #dc3545;">❌ Missing</span>'}
                      </td>
                      <td style="border: 1px solid #dee2e6; padding: 8px;">
                        ${comp.stepName || '<span style="color: #dc3545;">❌ Missing</span>'}
                      </td>
                      <td style="border: 1px solid #dee2e6; padding: 8px;">
                        <span style="background: ${comp.priority === 'high' ? '#dc3545' : comp.priority === 'medium' ? '#ffc107' : '#6c757d'}; color: white; padding: 2px 6px; border-radius: 3px; font-size: 11px;">
                          ${comp.priority.toUpperCase()}
                        </span>
                      </td>
                      <td style="border: 1px solid #dee2e6; padding: 8px;">
                        ${
                          isValid
                            ? '<span style="color: #28a745;">✅ Valid</span>'
                            : '<span style="color: #dc3545;">❌ Invalid</span>'
                        }
                      </td>
                    </tr>
                  `
                  })
                  .join('')}
              </tbody>
            </table>
          `
              : `
            <p style="color: #6c757d; font-style: italic;">No trackable components registered yet.</p>
          `
          }
        </div>
        
        <!-- Component Registry Information -->
        <div style="background: #f8f9fa; padding: 15px; border-radius: 5px;">
          <h4>📋 Component Registry Status</h4>
          <details style="margin-top: 10px;">
            <summary style="cursor: pointer; font-weight: bold;">View Registry Details</summary>
            <pre style="background: white; padding: 10px; border-radius: 3px; font-size: 12px; overflow-x: auto; margin-top: 10px;">${registryReport}</pre>
          </details>
        </div>
        
        <!-- Quick Actions -->
        <div style="margin-top: 20px; padding: 15px; background: #e9ecef; border-radius: 5px;">
          <h4>🔧 Quick Actions</h4>
          <p style="margin: 5px 0; font-size: 13px;">
            • <strong>Export Matomo Config:</strong> Use console command <code>funnelTracker.exportMatomoConfig()</code><br>
            • <strong>Validate Components:</strong> Check browser console for validation messages<br>
            • <strong>Debug Mode:</strong> Enable detailed logging for troubleshooting
          </p>
        </div>
      </div>
    `
  }

  /**
   * Scan existing components on initialization
   */
  private scanExistingComponents(): void {
    const wrapper = this.editor.DomComponents.getWrapper()
    if (!wrapper) return

    const allComponents = wrapper.find('*')
    let processedCount = 0

    allComponents.forEach(component => {
      if (this.isComponentTrackable(component)) {
        this.processActionableComponent(component)
        processedCount++
      }
    })

    // console.log(
    //   `🔍 Scanned and processed ${processedCount} existing trackable components`
    // )

    // Log component breakdown by type
    const componentsByType: Record<string, number> = {}
    allComponents.forEach(component => {
      const type =
        component.get('type') ||
        component.get('tagName')?.toLowerCase() ||
        'unknown'
      componentsByType[type] = (componentsByType[type] || 0) + 1
    })

    // console.log('📊 Component breakdown:', componentsByType)
  }

  /**
   * Get all trackable components
   */
  public getTrackableComponents(): TrackableComponent[] {
    return Array.from(this.trackableComponents.values())
  }

  /**
   * Get funnel steps for Matomo integration
   */
  public getFunnelSteps(): Array<{
    name: string
    stepId: string
    priority: string
  }> {
    return this.getTrackableComponents()
      .filter(comp => comp.stepId && comp.stepName)
      .sort((a, b) => {
        const priorityOrder: Record<string, number> = {
          high: 3,
          medium: 2,
          low: 1
        }
        return priorityOrder[b.priority] - priorityOrder[a.priority]
      })
      .map(comp => ({
        name: comp.stepName!,
        stepId: comp.stepId!,
        priority: comp.priority
      }))
  }

  /**
   * Export configuration for Matomo funnel setup
   */
  public exportMatomoConfig(): object {
    const steps = this.getFunnelSteps()
    const config = {
      funnelName: `Landing Page Funnel - ${new Date().toISOString().split('T')[0]}`,
      steps: steps.map((step, index) => ({
        name: step.name,
        pattern: step.stepId,
        pattern_type: 'eventname_contains',
        condition: 'contains',
        comparison: 'Event Name',
        required: step.priority === 'high' ? '1' : '0',
        step_order: index + 1
      }))
    }

    // console.log('📊 Matomo Funnel Configuration:', config)
    return config
  }

  /**
   * Get current system status and statistics
   */
  public getSystemStatus(): {
    totalComponents: number
    trackableComponents: number
    highPriorityComponents: number
    conversionComponents: number
    warnings: number
    isHealthy: boolean
  } {
    const components = this.getTrackableComponents()
    const highPriorityComponents = components.filter(c => c.priority === 'high')
    const conversionComponents = components.filter(c => {
      const config = getComponentConfig(c.type)
      return config?.isConversionAction
    })

    const warningsCount = this.warnings.length
    const isHealthy = components.length > 0 && warningsCount === 0

    return {
      totalComponents: components.length,
      trackableComponents: components.length,
      highPriorityComponents: highPriorityComponents.length,
      conversionComponents: conversionComponents.length,
      warnings: warningsCount,
      isHealthy
    }
  }

  /**
   * Destroy the tracking system and cleanup
   */
  public destroy(): void {
    // Clear data - event listeners will be garbage collected when editor is destroyed
    this.trackableComponents.clear()
    this.warnings = []

    // console.log('🧹 Funnel Tracking System destroyed and cleaned up')
  }
}

// Factory function to initialize the system
export function initializeFunnelTracking(
  editor: Editor,
  config?: Partial<FunnelTrackingConfig>
): FunnelTrackingSystem {
  const tracker = new FunnelTrackingSystem(editor, config)

  // Expose to global scope for debugging
  if (typeof window !== 'undefined') {
    ;(
      window as typeof window & { funnelTracker?: FunnelTrackingSystem }
    ).funnelTracker = tracker
    // console.log('🎯 Funnel Tracker exposed to global scope as window.funnelTracker');
    // console.log('   Available methods: getSystemStatus(), exportMatomoConfig(), getTrackableComponents()');
  }

  return tracker
}
