import { ExtendedLandingPage } from '@/context/analytics-context/types'
import { LandingPage } from '@prisma/client'
import juice from 'juice'
import { twi } from 'tw-to-css'
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

const convertTailwindToInline = (html: string | undefined) => {
  return html?.replace(/class="([^"]*)"/g, (match, classNames) => {
    const inlineStyles = twi(classNames)
    return `style="${inlineStyles}"`
  })
}

const extractStyles = (
  css: string | undefined,
  type: 'id' | 'class'
): Record<string, string> => {
  if (!css) return {}

  const styles: Record<string, string> = {}

  // Regular expression for extracting styles based on 'id' or 'class' selectors
  const regex =
    type === 'id'
      ? /#([a-zA-Z0-9_-]+)\s*{([^}]*)}/g
      : /\.([a-zA-Z0-9_-]+)\s*{([^}]*)}/g

  let match
  while ((match = regex.exec(css)) !== null) {
    const name = match[1].trim()
    const rules = match[2].trim().replace(/\n/g, '').replace(/\s+/g, ' ')
    styles[name] = rules
  }

  return styles
}

export const exportEmailHtml = (
  html: string | undefined,
  css: string | undefined
) => {
  const inlineHTML = convertTailwindToInline(html)
  let newInlineHTML = inlineHTML

  const idStyles = extractStyles(css, 'id')
  const classStyles = extractStyles(html, 'class')

  newInlineHTML = newInlineHTML?.replace(
    /<([a-zA-Z0-9]+)([^>]*)>/g,
    (match: string, tagName: string, attributes: string): string => {
      const sanitizedAttributes: string = attributes.replace(
        /\s([a-zA-Z0-9-]+)(?:-\d+)(?:=|>|\s)/g, 
        (attrMatch: string, attrName: string): string => {
          if (attrName.includes('-')) {
            return attrMatch.replace(
              `${attrName}`, 
              `data-${attrName.replace(/-/g, '-')}`
            )
          }
          return attrMatch
        }
      )
      return `<${tagName}${sanitizedAttributes}>`
    }
  )

  // First, preserve image dimensions by adding explicit styles
  newInlineHTML = newInlineHTML?.replace(
    /<img([^>]+)>/g,
    (match, attributes) => {
      const width = attributes.match(/width="([^"]+)"/)?.[1]
      const height = attributes.match(/height="([^"]+)"/)?.[1]
      
      if (width && height) {
        return `<img${attributes} style="width:${width}px; height:${height}px; max-width:${width}px; max-height:${height}px; display:block;">`
      }
      return match
    }
  )

  // Apply ID styles
  newInlineHTML = newInlineHTML?.replace(
    /(<[^>]+) id="([^"]*)"/g,
    (match, tagStart, idValue) => {
      const styles = idStyles[idValue]
      if (styles) {
        return `${tagStart} style="${styles}"`
      }
      return match
    }
  )

  // Apply class styles
  newInlineHTML = newInlineHTML?.replace(
    /(<[^>]+) class="([^"]*)"/g,
    (match, tagStart, classValue) => {
      const styles = classValue
        .split(/\s+/)
        .map((cls: string) => classStyles[cls])
        .filter(Boolean)
        .join('; ')

      if (styles) {
        return `${tagStart} style="${styles}"`
      }
      return match
    }
  )

  // Preserve image styles while replacing other styles
  newInlineHTML = newInlineHTML?.replace(/style="([^"]*)"/g, (match, style) => {
    // Don't modify styles for images that have explicit dimensions
    if (match.includes('width:') && match.includes('height:') && match.includes('px')) {
      return match
    }

    // Replace modern CSS with email-client compatible styles
    style = style.replace(/display:\s*flex/g, 'display: table; width: 100%')
    style = style.replace(/flex-direction:\s*row/g, 'display: table-row; width: 100%')
    style = style.replace(/flex-direction:\s*column/g, 'display: table-cell; width: 100%')
    
    // Better centering for different email clients
    style = style.replace(
      /justify-content:\s*center/g,
      'text-align: center; margin-left: auto; margin-right: auto'
    )
    
    // Improved vertical alignment
    style = style.replace(/align-items:\s*center/g, 'vertical-align: middle; text-align: center')
    
    // Width and display handling (skip for images)
    if (!match.includes('<img')) {
      style = style.replace(/flex-shrink:\s*0/g, 'width: auto; max-width: 100%')
      style = style.replace(/flex-wrap:\s*wrap/g, 'display: block; width: 100%')
      style = style.replace(/display:\s*block/g, 'display: block; width: 100%')
      style = style.replace(/width:\s*100%/g, 'width: 100%; max-width: 600px')
    }
    
    // Better margin handling
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    style = style.replace(/margin:\s*([^\s;]*)/g, (match: any, value: any) => {
      return value === 'auto' ? 'margin: 0 auto' : `margin: ${value}`
    })

    // Add email client specific styles
    style += [
      'mso-table-lspace: 0pt',
      'mso-table-rspace: 0pt',
      'mso-line-height-rule: exactly',
      'mso-padding-alt: 0pt 0pt 0pt 0pt',
      '-webkit-text-size-adjust: 100%',
      '-ms-text-size-adjust: 100%'
    ].join('; ')

    return `style="${style}"`
  })

  // Rest of the function remains the same...
  return `
    <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
    <html xmlns="http://www.w3.org/1999/xhtml">
      <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <meta name="color-scheme" content="">
        <meta name="supported-color-schemes" content="">
        <style type="text/css">
          /* Base styles */
          body {
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            -webkit-text-size-adjust: 100% !important;
            -ms-text-size-adjust: 100% !important;
            -webkit-font-smoothing: antialiased !important;
          }
          
          /* Image specific styles */
          img {
            border: 0 !important;
            outline: none !important;
            text-decoration: none !important;
            -ms-interpolation-mode: bicubic !important;
          }
          
          /* Client-specific styles */
          body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
          table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }

          /* Reset styles */
          table { border-collapse: collapse !important; }
          body { height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important; }

          /* iOS blue links */
          a[x-apple-data-detectors] {
            color: inherit !important;
            text-decoration: none !important;
            font-size: inherit !important;
            font-family: inherit !important;
            font-weight: inherit !important;
            line-height: inherit !important;
          }
          
          ${css}
        </style>
      </head>
      <body style="margin: 0; padding: 0; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;">
        <!--[if mso]>
        <table role="presentation" width="100%">
        <tr>
        <td>
        <![endif]-->
        ${newInlineHTML}
        <!--[if mso]>
        </td>
        </tr>
        </table>
        <![endif]-->
      </body>
    </html>
  `
}

export const convertInternalCssToInline = (html: string, css: string) => {
  // Convert internal CSS to inline styles
  let inlinedHtml = juice.inlineContent(html, css, {
    removeStyleTags: true, // Removes <style> tags after conversion
    applyStyleTags: true,
    preserveMediaQueries: true, // Keeps media queries
    preserveImportant: true
  })

  // Fix unsupported styles for emails
  const unsupportedStyles = [
    { prop: 'position: fixed', replacement: '' }, // Remove fixed positioning
    {
      prop: 'position: absolute',
      replacement: 'position: relative; top: 0; left: 0'
    }, // Remove absolute positioning
    {
      prop: 'display: flex',
      replacement: 'display: table; vertical-align: middle;'
    }, // Change flex to table
    { prop: 'justify-content: center', replacement: 'text-align: center;' }, // Center align elements
    { prop: 'align-items: center', replacement: 'vertical-align: middle;' }, // Adjust alignment
    { prop: 'background-image', replacement: '' } // Remove background images (Gmail strips them)
  ]

  unsupportedStyles.forEach(({ prop, replacement }) => {
    const regex = new RegExp(prop, 'g')
    inlinedHtml = inlinedHtml.replace(regex, replacement)
  })

  return inlinedHtml
}

export const clearSelectedEmails = () => {
  localStorage.removeItem('selectedEmails')
}

export const getLocalStorage = (key: string) => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(key)
  }
  return null
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
export const upsertObjectImmutable = (
  array: ExtendedLandingPage[],
  newObj: LandingPage,
  key: string
): ExtendedLandingPage[] => {
  const exists = array.some(
    item =>
      item[key as keyof ExtendedLandingPage] ===
      newObj[key as keyof LandingPage]
  )

  if (!exists) {
    // Remove object if it exists
    return [newObj as LandingPage, ...array]
  } else {
    // Add new object if it doesn't exist
    const filteredArray = array.filter(
      item =>
        item[key as keyof ExtendedLandingPage] !==
        newObj[key as keyof LandingPage]
    )
    return [newObj, ...filteredArray]
  }
}

export const getLandingPageFromLocalStorage =
  (): ExtendedLandingPage | null => {
    if (typeof window === 'undefined') {
      return null // Return null if not in a browser environment
    }

    const item = localStorage.getItem('landingPage')
    return item ? (JSON.parse(item) as ExtendedLandingPage) : null
  }

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const handleApiError = (
  error: any,
  defaultMessage = 'Something went wrong'
) => {
  // Only log errors in development
  if (process.env.NODE_ENV === 'development') {
    console.error('API Error:', error)
  }

  if (error.response) {
    let errorMessage = defaultMessage

    // Handle different response data formats
    if (error.response.data?.detail) {
      if (typeof error.response.data.detail === 'string') {
        // Handle FastAPI string errors
        errorMessage = error.response.data.detail.replace(/401:|500:|404:/g, '')
      } else if (Array.isArray(error.response.data.detail)) {
        // Handle FastAPI validation errors (array format)
        errorMessage = error.response.data.detail
          .map((err: any) => err.msg || err.message || String(err))
          .join(', ')
      } else {
        // Handle other detail formats
        errorMessage = String(error.response.data.detail)
      }
    } else if (error.response.data?.message) {
      // Handle NestJS message format
      errorMessage = String(error.response.data.message)
    } else if (error.response.data?.error) {
      // Handle generic error property
      errorMessage = String(error.response.data.error)
    }

    throw new Error(errorMessage)
  } else if (error.request) {
    // Network error
    throw new Error('Network error - unable to reach server')
  } else {
    // Other errors
    throw new Error(error.message || defaultMessage)
  }
}

export const formatPercentage = (value: number): string => {
  const rounded = Math.round(value * 10) / 10
  return rounded % 1 === 0 ? rounded.toString() : rounded.toFixed(1)
}
