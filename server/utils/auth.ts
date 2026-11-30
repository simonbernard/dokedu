export function isAdminRole(role?: string | null) {
  return role === "admin" || role === "owner"
}

export function requireAdmin(user: { role?: string | null }) {
  if (!isAdminRole(user.role)) {
    throw createError({ statusCode: 403, message: "Forbidden" })
  }
}
