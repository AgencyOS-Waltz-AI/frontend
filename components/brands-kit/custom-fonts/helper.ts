import opentype from 'opentype.js'

export const handleFontUpload = (file: File) => {
  if (!file) return

  const reader = new FileReader()
  reader.onload = function (e) {
    try {
      const arrayBuffer = e.target?.result as ArrayBuffer
      const font = opentype.parse(arrayBuffer)

      const fontFamily = font.names.fontFamily?.en || 'Unknown'
      const fontSubfamily = font.names.fontSubfamily?.en || 'Unknown'
      const weight = font.tables.os2?.usWeightClass || 400
      const fsSelection = font.tables.os2?.fsSelection

      const isItalic = fsSelection & 0x01
      const style = isItalic ? 'Italic' : 'Normal'

      return {
        fontFamily,
        fontSubfamily,
        weight,
        style
      }
    } catch (err) {
      console.error('Font parse error:', err)
    }
  }

  reader.readAsArrayBuffer(file)
}
