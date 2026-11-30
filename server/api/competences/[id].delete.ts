import { competences } from "../../database/schema"
import { z } from "zod"
import { eq, and, isNull } from "drizzle-orm"

const paramsSchema = z.object({ id: z.string() })

async function softDeleteTree(id: string, organisationId: string) {
  const children = await useDrizzle()
    .select({ id: competences.id })
    .from(competences)
    .where(and(eq(competences.competenceId, id), eq(competences.organisationId, organisationId), isNull(competences.deletedAt)))

  for (const child of children) {
    await softDeleteTree(child.id, organisationId)
  }

  await useDrizzle()
    .update(competences)
    .set({ deletedAt: new Date(), updatedAt: new Date() })
    .where(and(eq(competences.id, id), eq(competences.organisationId, organisationId)))
}

export default defineEventHandler(async (event) => {
  const { user, secure } = await requireUserSession(event)
  if (!secure) throw createError({ statusCode: 401, message: "Unauthorized" })
  requireAdmin(user)

  const { id } = await getValidatedRouterParams(event, paramsSchema.parse)

  const [existing] = await useDrizzle()
    .select({ id: competences.id })
    .from(competences)
    .where(and(eq(competences.id, id), eq(competences.organisationId, secure.organisationId), isNull(competences.deletedAt)))
    .limit(1)

  if (!existing) throw createError({ statusCode: 404, message: "Competence not found" })

  await softDeleteTree(id, secure.organisationId)
  return {}
})
