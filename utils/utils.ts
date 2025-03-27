import { twi } from "tw-to-css"

const convertTailwindToInline = (html: string | undefined) => {
  return html?.replace(/class="([^"]*)"/g, (match, classNames) => {
    const inlineStyles = twi(classNames)
    return `style="${inlineStyles}"`
  })
}

export const exportEmailHtml = (
  html: string | undefined,
  css: string | undefined
) => {
  const inlineHTML = convertTailwindToInline(html)

  return `
      <html>
        <head>
          <style>${css}</style>
        </head>
        <body>${inlineHTML}</body>
      </html>
    `
}

export const clearSelectedEmails = () => {
  localStorage.removeItem('selectedEmails')
}