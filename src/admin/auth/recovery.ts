/**
 * Recovery codes are generated in the browser with the Web Crypto API and
 * displayed once. Only a SHA-256 hash is stored in Supabase. The alphabet
 * omits I, O, 0 and 1 so codes are easy to read aloud or copy accurately.
 */
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

function randomToken(length: number) {
  const output: string[] = []
  while (output.length < length) {
    const bytes = crypto.getRandomValues(new Uint8Array(length * 2))
    for (const byte of bytes) {
      if (output.length >= length) break
      // Reject the tail that would bias the modulo distribution.
      if (byte < 256 - (256 % ALPHABET.length)) {
        output.push(ALPHABET[byte % ALPHABET.length])
      }
    }
  }
  return output.join('')
}

export function generateRecoveryCodes(count = 10) {
  return Array.from({ length: count }, () => {
    const raw = randomToken(10)
    return `${raw.slice(0, 5)}-${raw.slice(5)}`
  })
}

export function normalizeRecoveryCode(code: string) {
  return code.trim().toUpperCase()
}
