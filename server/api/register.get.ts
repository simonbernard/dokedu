export default defineEventHandler(() => ({
  enabled: process.env.NUXT_ALLOW_REGISTER === "true"
}))
