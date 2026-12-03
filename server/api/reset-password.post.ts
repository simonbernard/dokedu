import { sessions, users } from "../database/schema"
import { and, eq, isNull } from "drizzle-orm"
import { z } from "zod"

const bodySchema = z.object({
  password: z.string().min(8),
  token: z.string().min(1)
})

export default defineEventHandler(async (event) => {
  const parsed = bodySchema.safeParse(await readBody(event))
  if (!parsed.success) {
    const passwordIssue = parsed.error.issues.some((issue) => issue.path[0] === "password")
    console.warn(`reset-password: invalid body (${parsed.error.issues.map((issue) => issue.path.join(".") || "root").join(", ")})`)
    throw createError({
      statusCode: 400,
      message: passwordIssue
        ? "Das Passwort muss mindestens 8 Zeichen haben."
        : "Der Link zum Zurücksetzen ist ungültig. Fordere bitte einen neuen an."
    })
  }

  const password = parsed.data.password
  const token = parsed.data.token.trim()

  const [user] = await useDrizzle().select().from(users).where(eq(users.resetPasswordToken, token)).limit(1)
  if (!user?.resetPasswordToken || !user.resetPasswordExpiresAt) {
    console.warn("reset-password: no matching token")
    throw createError({
      statusCode: 400,
      message: "Der Link zum Zurücksetzen ist ungültig oder abgelaufen. Fordere bitte einen neuen an."
    })
  }

  if (user.resetPasswordExpiresAt < new Date()) {
    console.warn(`reset-password: token expired at ${user.resetPasswordExpiresAt.toISOString()}`)
    throw createError({
      statusCode: 400,
      message: "Der Link zum Zurücksetzen ist abgelaufen. Fordere bitte einen neuen an."
    })
  }

  try {
    const hashedPassword = await hashPassword(password)

    await useDrizzle()
      .update(users)
      .set({ password: hashedPassword, resetPasswordToken: null, resetPasswordExpiresAt: null })
      .where(eq(users.id, user.id))

    await useDrizzle()
      .update(sessions)
      .set({ deletedAt: new Date() })
      .where(and(eq(sessions.userId, user.id), isNull(sessions.deletedAt)))
  } catch (error) {
    console.error("reset-password: failed to update password", error)
    throw createError({
      statusCode: 500,
      message: "Das Passwort konnte nicht gespeichert werden. Bitte versuche es später noch einmal."
    })
  }

  return {}
})
