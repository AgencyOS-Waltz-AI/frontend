export async function optimizeImage(file: File): Promise<{blob: Blob, base64: string}> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')

    img.onload = () => {
      // Max dimensions
      const maxWidth = 1920
      const maxHeight = 1080

      let width = img.width
      let height = img.height

      // Calculate dimensions while maintaining aspect ratio
      if (width > maxWidth) {
        height = (height * maxWidth) / width
        width = maxWidth
      }
      if (height > maxHeight) {
        width = (width * maxHeight) / height
        height = maxHeight
      }

      canvas.width = width
      canvas.height = height
      ctx?.clearRect(0, 0, canvas.width, canvas.height)
      ctx?.drawImage(img, 0, 0, width, height)
      const mimeType = file.type.startsWith('image/') ? file.type : 'image/png'

      const base64 = canvas.toDataURL(mimeType, 0.8)

      canvas.toBlob(
        blob => {
          if (blob) resolve({ blob, base64 })
          else reject(new Error('Failed to create blob'))
        },
        mimeType,
        0.8 // Quality setting
      )
    }

    img.onerror = reject
    img.src = URL.createObjectURL(file)
  })
}
