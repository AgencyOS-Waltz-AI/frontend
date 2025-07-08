import { createClient } from '@/utils/supabase/client'
import { optimizeImage } from './browserImageOptimizer'

/**
 * Uploads an image file to Supabase storage and returns the public URL
 */
export async function uploadImageToSupabase(file: File): Promise<string | null> {
  try {
    const supabase = createClient()
    const timestamp = Date.now()
    const cleanName = file.name.replace(/\s+/g, '-')
    const fileName = `${timestamp}-${cleanName}`
    const filePath = `email-builder/${fileName}`
    
    // Optimize the image before uploading
    const optimized = await optimizeImage(file)

    console.log('Optimized image:', optimized)
    
    // Upload the file to Supabase
    const { error } = await supabase.storage
      .from('email-builder') // Make sure this bucket exists in your Supabase project
      .upload(filePath, optimized.blob, { 
        upsert: true,
        contentType: file.type
      })

    if (error) {
      console.error('Image upload failed:', error)
      return null
    }

    // Get the public URL of the uploaded file
    const { data } = supabase.storage
      .from('email-builder')
      .getPublicUrl(filePath)
      
    if (!data?.publicUrl) {
      console.error('Failed to get public URL')
      return null
    }
    
    return data.publicUrl
  } catch (error) {
    console.error('Unexpected upload error:', error)
    return null
  }
}