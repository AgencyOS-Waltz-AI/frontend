# Icon System Documentation

A flexible, type-safe icon system for React applications that allows easy customization of size, color, and styling.

## Features

- ✅ **Type-safe**: Full TypeScript support with autocomplete
- ✅ **Customizable**: Easy to change size, color, and variants
- ✅ **Consistent**: Unified API for all icons
- ✅ **Extensible**: Easy to add new icons
- ✅ **Performance**: No external dependencies, optimized SVGs
- ✅ **Developer-friendly**: Utilities for converting SVG files

## Quick Start

```tsx
import { Icon } from '@/components/icons';

// Basic usage
<Icon name="link" />

// With custom size and color
<Icon name="copy" size={32} color="#3B82F6" />

// Using preset sizes and colors
<Icon name="calendar" size="lg" color="primary" />

// With variants and hover effects
<Icon name="globe" variant="outline" hover />
```

## Available Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `IconName` | - | **Required.** The name of the icon |
| `size` | `number \| string \| IconSize` | `24` | Size in pixels or preset size |
| `color` | `string \| IconColor` | `'currentColor'` | Color value or preset color |
| `variant` | `'filled' \| 'outline' \| 'ghost'` | `'filled'` | Visual variant |
| `hover` | `boolean` | `false` | Enable hover effects |
| `className` | `string` | - | Additional CSS classes |

## Size Presets

```tsx
// Available size presets
const sizes = {
  xs: 12,    // <Icon size="xs" />
  sm: 16,    // <Icon size="sm" />
  md: 20,    // <Icon size="md" />
  lg: 24,    // <Icon size="lg" />
  xl: 32,    // <Icon size="xl" />
  '2xl': 48, // <Icon size="2xl" />
  '3xl': 64  // <Icon size="3xl" />
};
```

## Color Presets

```tsx
// Available color presets
const colors = {
  primary: '#3B82F6',
  secondary: '#6B7280',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  muted: '#9CA3AF',
  white: '#FFFFFF',
  black: '#000000'
};
```

## Adding New Icons

### Method 1: Direct Registry Addition

1. Open `IconRegistry.ts`
2. Add your icon data to the `iconRegistry` object:

```tsx
export const iconRegistry: Record<string, IconData> = {
  // ... existing icons
  myNewIcon: {
    viewBox: "0 0 24 24",
    paths: [
      "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"
    ]
  }
};
```

### Method 2: Using Utility Functions

```tsx
import { addIconFromSvg, generateIconCode } from '@/components/icons';

// Convert SVG string to icon data
const svgString = `<svg viewBox="0 0 24 24">...</svg>`;
addIconFromSvg('myIcon', svgString);

// Generate TypeScript code for manual addition
const code = generateIconCode('myIcon', svgString);
console.log(code); // Copy this to IconRegistry.ts
```

### Method 3: Batch Processing

```tsx
import { batchGenerateIconCode } from '@/components/icons';

const svgFiles = [
  { name: 'icon1', svgString: '<svg>...</svg>' },
  { name: 'icon2', svgString: '<svg>...</svg>' }
];

const codes = batchGenerateIconCode(svgFiles);
codes.forEach(code => console.log(code));
```

## Usage Examples

### Basic Icons

```tsx
// Simple icon
<Icon name="link" />

// Custom size
<Icon name="copy" size={20} />

// Custom color
<Icon name="calendar" color="#FF6B6B" />
```

### Advanced Usage

```tsx
// Outline variant with hover
<Icon 
  name="globe" 
  variant="outline" 
  hover 
  className="cursor-pointer" 
/>

// Large icon with preset color
<Icon 
  name="link" 
  size="2xl" 
  color="primary" 
/>

// Ghost variant for subtle icons
<Icon 
  name="copy" 
  variant="ghost" 
  size="sm" 
/>
```

### In Buttons

```tsx
<button className="flex items-center gap-2">
  <Icon name="copy" size="sm" />
  Copy to clipboard
</button>
```

### With Conditional Styling

```tsx
<Icon 
  name="calendar" 
  color={isActive ? 'primary' : 'muted'}
  size={isLarge ? 'lg' : 'md'}
/>
```

## Available Icons

Current icons in the registry:
- `link` - Link/URL icon
- `copy` - Copy/duplicate icon  
- `calendar` - Calendar/date icon
- `globe` - Globe/world icon
- `info-blue` - Blue information icon
- `error` - Error/cross icon (red)
- `warning` - Warning/alert triangle icon (yellow)
- `success` - Success/checkmark icon (green)
- `cookie` - Cookie icon
- `eye` - Eye/visibility icon
- `lock-alt` - Lock/security icon
- `message-1` - Message/chat icon
- `settings` - Settings/gear icon
- `shield` - Shield/protection icon

To see all available icons:

```tsx
import { getAvailableIcons } from '@/components/icons';
console.log(getAvailableIcons());
```

### Status Icons

The icon system includes a set of status icons for different states:

```tsx
// Information
<Icon name="info-blue" color="#0050B2" />

// Error
<Icon name="error" color="#EB0004" />

// Warning
<Icon name="warning" color="#D38705" />

// Success
<Icon name="success" color="#278B38" />
```

These status icons are commonly used to provide visual feedback in forms, alerts, and notifications.

## Best Practices

### 1. Use Semantic Names
```tsx
// Good
<Icon name="calendar" />
<Icon name="userProfile" />

// Avoid
<Icon name="icon1" />
<Icon name="svg_24px" />
```

### 2. Consistent Sizing
```tsx
// Use preset sizes for consistency
<Icon name="link" size="md" />
<Icon name="copy" size="md" />

// Rather than arbitrary values
<Icon name="link" size={23} />
<Icon name="copy" size={25} />
```

### 3. Accessible Colors
```tsx
// Use currentColor to inherit text color
<Icon name="link" color="currentColor" />

// Or use semantic color names
<Icon name="warning" color="warning" />
```

### 4. Performance
```tsx
// Icons are optimized, but avoid unnecessary re-renders
const MemoizedIcon = React.memo(() => (
  <Icon name="calendar" size="lg" />
));
```

## Migration from Old System

If you're migrating from individual icon components:

```tsx
// Old way
import { LinkIcon } from '@/components/icons';
<LinkIcon width={24} height={24} />

// New way
import { Icon } from '@/components/icons';
<Icon name="link" size={24} />
```

## Troubleshooting

### Icon Not Found
```
Warning: Icon "myIcon" not found in icon registry
```
**Solution**: Make sure the icon is added to `IconRegistry.ts`

### TypeScript Errors
```
Type '"invalidIcon"' is not assignable to type 'IconName'
```
**Solution**: Only use icons that exist in the registry. TypeScript will autocomplete valid names.

### Styling Issues
- Use `className` for additional styling
- Use `currentColor` to inherit parent text color
- Check that Tailwind classes are properly applied

## Contributing

When adding new icons:

1. Ensure SVGs are optimized (remove unnecessary attributes)
2. Use consistent viewBox (preferably `0 0 24 24`)
3. Test with different sizes and colors
4. Add to this documentation
5. Consider accessibility (ensure sufficient contrast)

## File Structure

```
components/icons/
├── Icon.tsx           # Main Icon component
├── IconRegistry.ts    # Icon data registry
├── IconUtils.ts       # Utility functions
├── index.tsx          # Exports
├── README.md          # This documentation
└── [legacy icons]/    # Individual icon components (deprecated)
``` 