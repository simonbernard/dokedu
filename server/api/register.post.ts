import { organisations, users } from "../database/schema"
import { z } from "zod"

const bodySchema = z.object({
  organisationName: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
  password: z.string().min(8)
})

function isRegistrationEnabled() {
  return process.env.NUXT_ALLOW_REGISTER === "true"
}

export default defineEventHandler(async (event) => {
  if (!isRegistrationEnabled()) {
    throw createError({ statusCode: 403, message: "Registrierung ist deaktiviert." })
  }

  const body = await readValidatedBody(event, bodySchema.parse)

  // check if the user already exists
  const existing = await useDrizzle().select().from(users).where(eq(users.email, body.email))
  // do not throw an error just respond okay so the user can check their email
  if (existing.length > 0) return {}

  // Create organisation
  const createdOrgs = await useDrizzle()
    .insert(organisations)
    .values({
      name: body.organisationName
    })
    .returning()

  const org = createdOrgs[0]

  const hashedPassword = await hashPassword(body.password)

  await useDrizzle().insert(users).values({
    firstName: body.firstName,
    lastName: body.lastName,
    email: body.email,
    password: hashedPassword,
    role: "owner",
    organisationId: org.id
  })

  return {}
})
