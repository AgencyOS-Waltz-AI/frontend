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

  // First, preserve image dimensions by adding explicit styles
  newInlineHTML = newInlineHTML?.replace(
    /<img([^>]*)width=["']\d+["']([^>]*)height=["']\d+["']([^>]*)/gi,
    '<img$1$2$3'
  )
  newInlineHTML = newInlineHTML?.replace(
    /<table([^>]*)width=["']\d+["']([^>]*)height=["']\d+["']([^>]*)/gi,
    '<table$1$2$3'
  )
  newInlineHTML = newInlineHTML?.replace(
    /<td([^>]*)width=["']\d+["']([^>]*)height=["']\d+["']([^>]*)/gi,
    '<td$1$2$3'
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
    if (
      match.includes('width:') &&
      match.includes('height:') &&
      match.includes('px')
    ) {
      return match
    }

    // Replace modern CSS with email-client compatible styles
    style = style.replace(/display:\s*flex/g, 'display: table; width: 100%')
    style = style.replace(
      /flex-direction:\s*row/g,
      'display: table-row; width: 100%'
    )
    style = style.replace(
      /flex-direction:\s*column/g,
      'display: table-cell; width: 100%'
    )

    // Better centering for different email clients
    style = style.replace(
      /justify-content:\s*center/g,
      'text-align: center; margin-left: auto; margin-right: auto'
    )

    // Improved vertical alignment
    style = style.replace(
      /align-items:\s*center/g,
      'vertical-align: middle; text-align: center'
    )

    // Width and display handling (skip for images)
    // Remove any fixed pixel widths and heights, prioritize max-width and auto height
    style = style.replace(
      /width:\s*(\d+)px/g,
      'max-width:100% !important; width:100% !important;'
    )
    style = style.replace(/height:\s*(\d+)px/g, 'height:auto !important;')

    if (!match.includes('<img')) {
      style = style.replace(/flex-shrink:\s*0/g, 'width: auto; max-width: 100%')
      style = style.replace(/flex-wrap:\s*wrap/g, 'display: block; width: 100%')
      style = style.replace(/display:\s*block/g, 'display: block; width: 100%')
      // Override any fixed width or 100% width with max-width: 100% and display block
      style = style.replace(
        /width:\s*(\d+)(px|%)/g,
        (m: string, val: string, unit: string) =>
          `width:${val}${unit}; max-width:100% !important; display:block !important;`
      )
      style = style.replace(
        /width:\s*100%/g,
        'width: 100% !important; max-width: 100% !important; display:block !important;'
      )
    }

    // Better margin handling
    style = style.replace(
      /margin:\s*([^\s;]*)/g,
      (match: string, value: string) => {
        return value === 'auto' ? 'margin: 0 auto' : `margin: 0`
      }
    )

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

  let parsedHtml = juice(newInlineHTML || '')

  // Inject responsive CSS into the <style> tag
  parsedHtml = parsedHtml.replace(
    /<style\b[^>]*>[\s\S]*?<\/style>/gi,
    match => {
      let styleContent = match.substring(
        match.indexOf('>') + 1,
        match.lastIndexOf('<')
      )
      // Remove !important from mso-cell-special-affect: shadow;
      styleContent = styleContent.replace(
        /mso-cell-special-affect: shadow !important;/g,
        'mso-cell-special-affect: shadow;'
      )

      // Remove max-width: 600px from the style tag
      styleContent = styleContent.replace(/max-width:\s*600px\s*;?/g, '')
      // Add responsive styles for images and tables
      const responsiveStyles = `
          img { max-width: 100% !important; height: auto !important; box-sizing: border-box !important; }
          table { width: 100% !important; table-layout: fixed !important; }
          td { word-break: break-word !important; }
        `
      return `<style>${styleContent}${responsiveStyles}</style>`
    }
  )

  // Final sanitization or replacement for MSO specific width attributes if still present
  parsedHtml = parsedHtml
    .replace(/<table([^>]+)width=["'][^"]+["']/g, '<table$1')
    .replace(/<td([^>]+)width=["'][^"]+["']/g, '<td$1')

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
            height: auto !important;
            box-sizing: border-box !important;
          }
          
          /* Client-specific styles */
          body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
          table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }

          /* Reset styles */
          table { border-collapse: collapse !important; table-layout: fixed !important; }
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

          /* General responsive styles */
          html, body, * { min-width: 0 !important; box-sizing: border-box !important; }
          table, td {
            height: auto !important;
            box-sizing: border-box !important;
          }
          table { width: 100% !important; table-layout: fixed !important; }
          td { word-break: break-word !important; } /* Apply word-break specifically to td */
          
          ${css}
        </style>
      </head>
      <body style="margin: 0; padding: 0; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;">
        <!--[if mso]>
        <table role="presentation" width="100%">
        <tr>
        <td>
        <![endif]-->
        ${parsedHtml}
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
  const inlinedHtml = juice.inlineContent(html, css)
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
  const existingIndex = array.findIndex(
    (obj: ExtendedLandingPage) =>
      obj[key as keyof ExtendedLandingPage] === newObj[key as keyof LandingPage]
  )

  if (existingIndex !== -1) {
    // If object exists, update it immutably
    return array.map((obj, index) =>
      index === existingIndex ? { ...obj, ...newObj } : obj
    )
  } else {
    // If object does not exist, add it immutably
    return [...array, newObj]
  }
}

export const getLandingPageFromLocalStorage =
  (): ExtendedLandingPage | null => {
    if (typeof window !== 'undefined') {
      const storedData = localStorage.getItem('builder-content')
      return storedData ? JSON.parse(storedData) : null
    }
    return null
  }

export const handleApiError = (
  error: unknown,
  defaultMessage = 'Something went wrong'
) => {
  if (
    typeof error === 'object' &&
    error !== null &&
    'response' in error &&
    error.response &&
    typeof error.response === 'object' &&
    'data' in error.response &&
    error.response.data &&
    typeof error.response.data === 'object' &&
    'message' in error.response.data &&
    typeof error.response.data.message === 'string'
  ) {
    throw new Error(error.response.data.message)
  }  else if (
    typeof error === 'object' &&
    error !== null &&
    'response' in error &&
    error.response &&
    typeof error.response === 'object' &&
    'data' in error.response &&
    error.response.data &&
    typeof error.response.data === 'object' &&
    'detail' in error.response.data &&
    typeof error.response.data.detail === 'string'
  ) {  
    throw new Error(error.response.data.detail)
  } else if (error instanceof Error) {
    throw new Error(error.message)
  } else {
    throw new Error(defaultMessage)
  }
}

export const formatPercentage = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value / 100)
}
