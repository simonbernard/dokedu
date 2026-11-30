import { users } from "../../database/schema"
import { z } from "zod"
import { eq, and } from "drizzle-orm"

const paramsSchema = z.object({
  id: z.string()
})

export default defineEventHandler(async (event) => {
  const { user: sessionUser, secure } = await requireUserSession(event)
  if (!secure) throw createError({ statusCode: 401, message: "Unauthorized" })

  const { id } = await getValidatedRouterParams(event, paramsSchema.parse)

  const [existing] = await useDrizzle()
    .select({ id: users.id, role: users.role })
    .from(users)
    .where(and(eq(users.id, id), eq(users.organisationId, secure.organisationId)))
    .limit(1)

  if (!existing) throw createError({ statusCode: 404, message: "User not found" })
  if (existing.role !== "student") requireAdmin(sessionUser)

  await useDrizzle()
    .update(users)
    .set({ deletedAt: new Date(), updatedAt: new Date() })
    .where(and(eq(users.id, id), eq(users.organisationId, secure.organisationId)))

  return {}
})
