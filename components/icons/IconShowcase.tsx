import React from 'react';
import { Icon, getAvailableIcons, IconSizes, IconColors, IconName } from './index';

/**
 * IconShowcase - A component to demonstrate the icon system capabilities
 * This is for development/documentation purposes
 */
export const IconShowcase: React.FC = () => {
  const availableIcons = getAvailableIcons();

  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Icon System Showcase</h2>
        <p className="text-gray-600 mb-6">
          Demonstrating the flexible icon system with various sizes, colors, and variants.
        </p>
      </div>

      {/* Available Icons */}
      <section>
        <h3 className="text-xl font-semibold mb-4">Available Icons</h3>
        <div className="flex flex-wrap gap-4">
          {availableIcons.map((iconName) => (
            <div key={iconName} className="flex flex-col items-center p-4 border rounded-lg">
              <Icon name={iconName as IconName} size="lg" className="mb-2" />
              <span className="text-sm text-gray-600">{iconName}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Size Variations */}
      <section>
        <h3 className="text-xl font-semibold mb-4">Size Variations</h3>
        <div className="flex items-center gap-4 flex-wrap">
          {Object.entries(IconSizes).map(([sizeName, sizeValue]) => (
            <div key={sizeName} className="flex flex-col items-center">
              <Icon name="link" size={sizeName as keyof typeof IconSizes} className="mb-1" />
              <span className="text-xs text-gray-500">{sizeName} ({sizeValue}px)</span>
            </div>
          ))}
        </div>
      </section>

      {/* Color Variations */}
      <section>
        <h3 className="text-xl font-semibold mb-4">Color Variations</h3>
        <div className="flex items-center gap-4 flex-wrap">
          {Object.entries(IconColors).map(([colorName, colorValue]) => (
            <div key={colorName} className="flex flex-col items-center">
              <Icon name="copy" color={colorName as keyof typeof IconColors} size="lg" className="mb-1" />
              <span className="text-xs text-gray-500">{colorName}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Variants */}
      <section>
        <h3 className="text-xl font-semibold mb-4">Variants</h3>
        <div className="flex items-center gap-8">
          <div className="flex flex-col items-center">
            <Icon name="calendar" variant="filled" size="xl" className="mb-2" />
            <span className="text-sm text-gray-600">Filled</span>
          </div>
          <div className="flex flex-col items-center">
            <Icon name="calendar" variant="outline" size="xl" className="mb-2" />
            <span className="text-sm text-gray-600">Outline</span>
          </div>
          <div className="flex flex-col items-center">
            <Icon name="calendar" variant="ghost" size="xl" className="mb-2" />
            <span className="text-sm text-gray-600">Ghost</span>
          </div>
        </div>
      </section>

      {/* Interactive Examples */}
      <section>
        <h3 className="text-xl font-semibold mb-4">Interactive Examples</h3>
        <div className="space-y-4">
          {/* Button with icon */}
          <div>
            <h4 className="font-medium mb-2">Button with Icon</h4>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
              <Icon name="copy" size="sm" />
              Copy to Clipboard
            </button>
          </div>

          {/* Hover effect */}
          <div>
            <h4 className="font-medium mb-2">Hover Effects</h4>
            <div className="flex gap-4">
              <Icon name="link" size="lg" hover className="cursor-pointer" />
              <Icon name="globe" size="lg" hover color="primary" className="cursor-pointer" />
            </div>
          </div>

          {/* Custom styling */}
          <div>
            <h4 className="font-medium mb-2">Custom Styling</h4>
            <Icon 
              name="calendar" 
              size="2xl" 
              color="#FF6B6B" 
              className="drop-shadow-lg" 
            />
          </div>
        </div>
      </section>

      {/* Usage Examples */}
      <section>
        <h3 className="text-xl font-semibold mb-4">Code Examples</h3>
        <div className="space-y-4">
          <div className="bg-gray-100 p-4 rounded-lg">
            <h4 className="font-medium mb-2">Basic Usage</h4>
            <code className="text-sm">
              {`<Icon name="link" />`}
            </code>
          </div>
          
          <div className="bg-gray-100 p-4 rounded-lg">
            <h4 className="font-medium mb-2">With Size and Color</h4>
            <code className="text-sm">
              {`<Icon name="copy" size="lg" color="primary" />`}
            </code>
          </div>
          
          <div className="bg-gray-100 p-4 rounded-lg">
            <h4 className="font-medium mb-2">With Variant and Hover</h4>
            <code className="text-sm">
              {`<Icon name="globe" variant="outline" hover />`}
            </code>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IconShowcase; 