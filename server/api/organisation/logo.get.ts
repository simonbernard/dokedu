import { organisations } from "~~/server/database/schema"
import { eq } from "drizzle-orm"

export default defineEventHandler(async (event) => {
  const { secure } = await requireUserSession(event)
  if (!secure) throw createError({ statusCode: 401, message: "Unauthorized" })

  const [organisation] = await useDrizzle().select().from(organisations).where(eq(organisations.id, secure.organisationId))

  if (!organisation?.logoFileId) throw createError({ statusCode: 404, message: "Logo not found" })

  const raw = await useStorage("files").getItemRaw(organisation.logoFileId)
  const buffer = toBuffer(raw)
  if (!buffer || buffer.length === 0) {
    throw createError({ statusCode: 404, message: "Logo file not found in storage" })
  }

  setHeader(event, "Content-Type", "image/png")
  setHeader(event, "Cache-Control", "private, no-cache")
  return send(event, buffer)
})
