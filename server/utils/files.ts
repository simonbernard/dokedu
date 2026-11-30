export function toBuffer(raw: unknown): Buffer | null {
  if (!raw) return null
  if (Buffer.isBuffer(raw)) return raw
  if (raw instanceof ArrayBuffer) return Buffer.from(raw)
  if (ArrayBuffer.isView(raw)) return Buffer.from(raw.buffer, raw.byteOffset, raw.byteLength)
  if (typeof raw === "string") {
    const payload = raw.startsWith("base64:") ? raw.slice(7) : raw
    return Buffer.from(payload, "base64")
  }
  return null
}
