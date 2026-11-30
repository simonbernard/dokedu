import { nanoid } from "nanoid"
import { organisations } from "~~/server/database/schema"
import { eq } from "drizzle-orm"
import sharp from "sharp"

export default defineEventHandler(async (event) => {
  const { user, secure } = await requireUserSession(event)
  if (!secure) throw createError({ statusCode: 401, message: "Unauthorized" })
  requireAdmin(user)

  const formData = await readFormData(event)
  const file = formData.get("file") as File | null

  if (!file) throw createError({ statusCode: 400, message: "No file provided" })

  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"]
  if (file.type && !allowedTypes.includes(file.type)) {
    throw createError({ statusCode: 400, message: "Invalid file type. Only images are allowed." })
  }

  const maxSize = 5 * 1024 * 1024
  if (file.size > maxSize) {
    throw createError({ statusCode: 400, message: "File too large. Maximum size is 5MB." })
  }

  const input = Buffer.from(await file.arrayBuffer())
  let png: Buffer
  try {
    png = await sharp(input).rotate().png().toBuffer()
  } catch {
    throw createError({ statusCode: 400, message: "Datei konnte nicht als Bild gelesen werden." })
  }

  const id = nanoid()
  await useStorage("files").setItemRaw(id, png, {
    headers: { "Content-Type": "image/png" }
  })

  await useDrizzle()
    .update(organisations)
    .set({ logoFileId: id, updatedAt: new Date() })
    .where(eq(organisations.id, secure.organisationId))

  return { success: true, logo: id }
})
