import crypto from 'crypto'

const ENCRYPTION_KEY = Buffer.from(
  'bHE5d2tqaGc4N3Y2dDVyNHEzdzJ4MXUwejl5OHc3djY=',
  'base64'
)

interface EncryptedData {
  iv: string
  content: string
}

export function encryptEmail(email: string) {
  const iv = crypto.randomBytes(16)
  const cipher = crypto.createCipheriv('aes-256-cbc', ENCRYPTION_KEY, iv)

  let encrypted = cipher.update(email, 'utf8', 'base64')
  encrypted += cipher.final('base64')

  return {
    iv: iv.toString('base64'),
    content: encrypted
  }
}

export function decryptEmail({ iv, content }: EncryptedData) {
  const ivBuffer = Buffer.from(iv, 'base64')
  const decipher = crypto.createDecipheriv(
    'aes-256-cbc',
    ENCRYPTION_KEY,
    ivBuffer
  )

  let decrypted = decipher.update(content, 'base64', 'utf8')
  decrypted += decipher.final('utf8')
  return decrypted
}
