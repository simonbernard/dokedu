import { isNull } from "drizzle-orm"
import { userAttendances, users } from "../../database/schema"
import { z } from "zod"

const querySchema = z.object({
  date: z.coerce.date()
})

export default defineEventHandler(async (event) => {
  const { user, secure } = await requireUserSession(event)
  if (!secure) throw createError({ statusCode: 401, message: "Unauthorized" })

  const { date } = await getValidatedQuery(event, querySchema.parse)
  const db = useDrizzle()

  const students = await db
    .select({ id: users.id })
    .from(users)
    .where(and(eq(users.organisationId, secure.organisationId), eq(users.role, "student"), isNull(users.deletedAt)))

  const existing = await db
    .select({ userId: userAttendances.userId })
    .from(userAttendances)
    .where(and(eq(userAttendances.organisationId, secure.organisationId), eq(userAttendances.date, date)))

  const recorded = new Set(existing.map((row) => row.userId))
  const missing = students.filter((student) => !recorded.has(student.id))

  if (missing.length > 0) {
    await db
      .insert(userAttendances)
      .values(
        missing.map((student) => ({
          userId: student.id,
          date,
          state: "present" as const,
          createdBy: user.id,
          organisationId: secure.organisationId
        }))
      )
      .onConflictDoNothing()
  }

  const result = await db.query.users.findMany({
    columns: {
      id: true,
      firstName: true,
      lastName: true
    },
    with: {
      userAttendances: {
        where: and(
          //
          eq(userAttendances.organisationId, secure.organisationId),
          eq(userAttendances.date, date)
        ),
        limit: 1
      }
    },
    where: and(
      //
      eq(tables.users.organisationId, secure.organisationId),
      eq(tables.users.role, "student"),
      isNull(tables.users.deletedAt)
    ),
    orderBy: [users.firstName, users.lastName]
  })

  return result
})
