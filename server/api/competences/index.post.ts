import { competences } from "../../database/schema"
import { z } from "zod"
import { eq, and, isNull } from "drizzle-orm"

const bodySchema = z.object({
  name: z.string().min(1).max(255),
  competenceType: z.enum(["subject", "group", "competence"]),
  competenceId: z.string().nullable().optional(),
  color: z.string().nullable().optional(),
  grades: z.array(z.number().int().min(1).max(13)).optional()
})

function gradesRange(grades?: number[]) {
  if (grades && grades.length > 0) return grades
  return [1, 2, 3, 4, 5, 6]
}

export default defineEventHandler(async (event) => {
  const { user, secure } = await requireUserSession(event)
  if (!secure) throw createError({ statusCode: 401, message: "Unauthorized" })
  requireAdmin(user)

  const body = await readValidatedBody(event, bodySchema.parse)

  let parents: string[] = []
  let parent = null

  if (body.competenceId) {
    parent = await useDrizzle().query.competences.findFirst({
      where: and(
        eq(competences.id, body.competenceId),
        eq(competences.organisationId, secure.organisationId),
        isNull(competences.deletedAt)
      )
    })
    if (!parent) throw createError({ statusCode: 404, message: "Parent not found" })

    if (body.competenceType === "subject") {
      throw createError({ statusCode: 400, message: "A subject cannot have a parent" })
    }

    parents = [...(parent.parents ?? []), parent.id]
  } else if (body.competenceType !== "subject") {
    throw createError({ statusCode: 400, message: "Groups and competences need a parent" })
  }

  const [created] = await useDrizzle()
    .insert(competences)
    .values({
      name: body.name,
      competenceType: body.competenceType,
      competenceId: parent?.id ?? null,
      color: body.competenceType === "subject" ? body.color || "blue" : parent?.color || body.color || "gray",
      grades: gradesRange(body.grades),
      parents,
      createdBy: user.id,
      organisationId: secure.organisationId
    })
    .returning()

  return created
})
