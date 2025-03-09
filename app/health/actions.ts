'use server'
import { deleteUser } from '@/app/(main)/agency/(auth)/actions'

export async function deleteUserAction(formData: FormData): Promise<void> {
  const email = formData.get('email') as string
  const deletionReason = formData.get('deletionReason') as string
  await deleteUser(email, deletionReason)
}
