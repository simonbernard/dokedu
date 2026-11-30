import { competences } from "../../database/schema"
import { z } from "zod"
import { eq, and, isNull } from "drizzle-orm"

const paramsSchema = z.object({ id: z.string() })
const bodySchema = z.object({
  name: z.string().min(1).max(255).optional(),
  color: z.string().nullable().optional(),
  grades: z.array(z.number().int().min(1).max(13)).optional()
})

export default defineEventHandler(async (event) => {
  const { user, secure } = await requireUserSession(event)
  if (!secure) throw createError({ statusCode: 401, message: "Unauthorized" })
  requireAdmin(user)

  const { id } = await getValidatedRouterParams(event, paramsSchema.parse)
  const body = await readValidatedBody(event, bodySchema.parse)

  const [existing] = await useDrizzle()
    .select()
    .from(competences)
    .where(and(eq(competences.id, id), eq(competences.organisationId, secure.organisationId), isNull(competences.deletedAt)))
    .limit(1)

  if (!existing) throw createError({ statusCode: 404, message: "Competence not found" })

  const [updated] = await useDrizzle()
    .update(competences)
    .set({
      ...(body.name !== undefined ? { name: body.name } : {}),
      ...(body.color !== undefined ? { color: body.color } : {}),
      ...(body.grades !== undefined ? { grades: body.grades } : {}),
      updatedAt: new Date()
    })
    .where(eq(competences.id, id))
    .returning()

  return updated
})
