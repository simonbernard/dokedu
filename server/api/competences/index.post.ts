import { competences } from "../../database/schema"
import { z } from "zod"

const bodySchema = z.object({
  name: z.string().min(1).max(255),
  competenceType: z.literal("subject").optional().default("subject"),
  color: z.string().nullable().optional(),
  grades: z.array(z.number().int().min(1).max(13)).optional()
})

function gradesRange(grades?: number[]) {
  if (grades && grades.length > 0) return grades
  return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]
}

export default defineEventHandler(async (event) => {
  const { user, secure } = await requireUserSession(event)
  if (!secure) throw createError({ statusCode: 401, message: "Unauthorized" })
  requireAdmin(user)

  const body = await readValidatedBody(event, bodySchema.parse)

  const [created] = await useDrizzle()
    .insert(competences)
    .values({
      name: body.name,
      competenceType: "subject",
      competenceId: null,
      color: body.color || "blue",
      grades: gradesRange(body.grades),
      parents: [],
      createdBy: user.id,
      organisationId: secure.organisationId
    })
    .returning()

  return created
})
