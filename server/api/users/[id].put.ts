import { users } from "../../database/schema"
import { z } from "zod"
import { eq, and } from "drizzle-orm"

const userUpdateSchema = z.object({
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  studentBirthday: z.coerce.date().nullable().optional(),
  studentGrade: z.coerce.number().min(1).max(13).nullable().optional(),
  studentBirthplace: z.string().nullable().optional()
})

const paramsSchema = z.object({
  id: z.string()
})

export default defineEventHandler(async (event) => {
  const { user: sessionUser, secure } = await requireUserSession(event)
  if (!secure) throw createError({ statusCode: 401, message: "Unauthorized" })

  const { id } = await getValidatedRouterParams(event, paramsSchema.parse)
  const body = await readValidatedBody(event, userUpdateSchema.parse)

  const [existing] = await useDrizzle()
    .select({
      id: users.id,
      role: users.role
    })
    .from(users)
    .where(and(eq(users.id, id), eq(users.organisationId, secure.organisationId)))
    .limit(1)

  if (!existing) {
    throw createError({ statusCode: 404, message: "User not found or not allowed" })
  }

  if (existing.role !== "student") {
    requireAdmin(sessionUser)
  }

  const [result] = await useDrizzle()
    .update(users)
    .set({
      updatedAt: new Date(),
      ...(body.firstName !== undefined ? { firstName: body.firstName } : {}),
      ...(body.lastName !== undefined ? { lastName: body.lastName } : {}),
      ...(existing.role === "student" && body.studentBirthday !== undefined ? { studentBirthday: body.studentBirthday } : {}),
      ...(existing.role === "student" && body.studentGrade !== undefined ? { studentGrade: body.studentGrade ? `${body.studentGrade}` : null } : {}),
      ...(existing.role === "student" && body.studentBirthplace !== undefined ? { studentBirthplace: body.studentBirthplace } : {})
    })
    .where(and(eq(users.id, id), eq(users.organisationId, secure.organisationId)))
    .returning({
      id: users.id,
      firstName: users.firstName,
      lastName: users.lastName,
      role: users.role,
      studentBirthday: users.studentBirthday,
      studentGrade: users.studentGrade,
      studentBirthplace: users.studentBirthplace
    })

  return result
})
