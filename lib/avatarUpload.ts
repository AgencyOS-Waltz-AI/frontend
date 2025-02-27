'use client'

import { createClient } from '@/utils/supabase/client'

export async function uploadAvatar(
  userId: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  file: any
): Promise<string | null> {
  try {
    const supabase = createClient()

    const fileExt = file.name.split('.').pop()
    const fileName = `${userId}.${fileExt}`
    const filePath = `templates/${fileName}`

    const { error } = await supabase.storage
      .from('templates')
      .upload(filePath, file, { upsert: true })

    if (error) {
      console.error('Upload error:', error)
      return null
    }

    const { data } = supabase.storage.from('templates').getPublicUrl(filePath)
    return data.publicUrl
  } catch (error) {
    console.error('Unexpected upload error:', error)
    return null
  }
}
