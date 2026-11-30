import { nanoid } from "nanoid"
import { users } from "../../database/schema"
import { z } from "zod"
import { forgotPasswordProcess } from "../forgot-password.post"

const userSchema = z.object({
  id: z.string().nullable().optional().default(nanoid),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email().nullable().optional(),
  role: z.enum(["owner", "admin", "teacher", "student"]),
  studentBirthday: z.coerce.date().nullable().optional(),
  studentGrade: z.coerce.number().min(1).max(13).nullable().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  deletedAt: z.coerce.date().nullable().optional()
})

function isUniqueEmailError(error: unknown) {
  const chain: unknown[] = []
  let current: unknown = error
  for (let i = 0; i < 4 && current; i++) {
    chain.push(current)
    current = typeof current === "object" && current && "cause" in current ? (current as { cause?: unknown }).cause : undefined
  }
  return chain.some((item) => {
    if (!item || typeof item !== "object") return false
    const e = item as { code?: string; constraint?: string; message?: string }
    return e.code === "23505" || e.constraint === "users_email_unique" || String(e.message || "").includes("users_email_unique")
  })
}

export default defineEventHandler(async (event) => {
  const { user: sessionUser, secure } = await requireUserSession(event)
  if (!secure) throw createError({ statusCode: 401, message: "Unauthorized" })

  try {
    const user = await readValidatedBody(event, userSchema.parse)

    if (user.role === "admin" || user.role === "teacher") {
      requireAdmin(sessionUser)
      if (!user.email) throw createError({ statusCode: 400, message: "Invalid request body" })

      const email = user.email.toLowerCase()

      await useDrizzle().insert(users).values({
        firstName: user.firstName,
        lastName: user.lastName,
        email,
        role: user.role,
        organisationId: secure.organisationId
      })

      event.waitUntil(forgotPasswordProcess(email))

      return {}
    }

    const result = await useDrizzle()
      .insert(users)
      .values({ ...user, organisationId: secure.organisationId, role: "student" })
      .onConflictDoUpdate({
        target: users.id,
        set: {
          firstName: user.firstName,
          lastName: user.lastName,
          role: "student",
          studentBirthday: user.studentBirthday,
          studentGrade: user.studentGrade ? `${user.studentGrade}` : null,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
          deletedAt: user.deletedAt
        }
      })

    return result
  } catch (error: any) {
    if (error?.statusCode) throw error
    if (isUniqueEmailError(error)) {
      throw createError({ statusCode: 409, message: "Diese E-Mail-Adresse ist bereits vergeben." })
    }
    console.error(error)
    throw createError({ statusCode: 400, message: "Invalid request body" })
  }
})
