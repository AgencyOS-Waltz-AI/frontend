import { createClient } from '@/utils/supabase/client'

export async function uploadImageToBucket(file: File, originalName?: string): Promise<string | null> {
    try {
      const supabase = createClient()
      const timestamp = Date.now()
      const cleanName = originalName || file.name
      const fileName = `${timestamp}-${cleanName.replace(/\s+/g, '-')}`
      const filePath = `landing-page-builder/${fileName}`
 
    const { error } = await supabase.storage
      .from('landing-page-builder')
      .upload(filePath, file, { upsert: true })

      if (error) {
        console.error('Upload failed:', error)
        return null
      }

    const { data } = supabase.storage.from('landing-page-builder').getPublicUrl(filePath)
      if (!data?.publicUrl) {
        console.error('Failed to get public URL')
        return null
      }
      
    //   console.log('Image uploaded successfully:', data.publicUrl)
      return data.publicUrl
    } catch (error) {
      console.error('Unexpected upload error:', error)
      return null
    }
  }