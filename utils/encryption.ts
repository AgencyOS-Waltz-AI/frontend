import _crypto from 'crypto'

const ENCRYPTION_KEY = Buffer.from(
  'bHE5d2tqaGc4N3Y2dDVyNHEzdzJ4MXUwejl5OHc3djY=',
  'base64'
)

interface EncryptedData {
  iv: string
  content: string
}

export function encryptEmail(email: string) {
  const iv = _crypto.randomBytes(16)
  const cipher = _crypto.createCipheriv('aes-256-cbc', ENCRYPTION_KEY, iv)

  let encrypted = cipher.update(email, 'utf8', 'base64')
  encrypted += cipher.final('base64')

  return {
    iv: iv.toString('base64'),
    content: encrypted
  }
}

export async function decryptEmailParams(encryptedUrl: string) {
  try {
      const jsonStr = decodeURIComponent(encryptedUrl);
      const { iv, content } = JSON.parse(jsonStr);
      const ENCRYPTION_KEY_FASTAPI = "0123456789abcdef0123456789abcdef"; // same as Python key
      const keyBytes = new TextEncoder().encode(ENCRYPTION_KEY_FASTAPI);

      const ivBytes = Uint8Array.from(atob(iv), c => c.charCodeAt(0));
      const encryptedBytes = Uint8Array.from(atob(content), c => c.charCodeAt(0));

      const cryptoKey = await crypto.subtle.importKey(
          "raw",
          keyBytes,
          { name: "AES-CBC" },
          false,
          ["decrypt"]
      );

      const decryptedBuffer = await crypto.subtle.decrypt(
          { name: "AES-CBC", iv: ivBytes },
          cryptoKey,
          encryptedBytes
      );

      const decryptedBytes = new Uint8Array(decryptedBuffer);

      // Just decode directly, no manual padding removal:
      const decoder = new TextDecoder();
      return decoder.decode(decryptedBytes);

  } catch (err) {
      console.error("Decryption failed:", err);
      return "";
  }
}

export function decryptEmail({ iv, content }: EncryptedData) {
  const ivBuffer = Buffer.from(iv, 'base64')
  const decipher = _crypto.createDecipheriv(
    'aes-256-cbc',
    ENCRYPTION_KEY,
    ivBuffer
  )

  let decrypted = decipher.update(content, 'base64', 'utf8')
  decrypted += decipher.final('utf8')
  return decrypted
}
