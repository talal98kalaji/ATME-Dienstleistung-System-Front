// Role helpers derived from the current user object.
//
// The /accounts/login/ user object includes: id, username, user_type,
// first_name, last_name, is_superuser, is_active.
// After login we best-effort enrich it with `level` and `is_staff` from
// /accounts/employees/<id>/ (see Login.jsx). Helpers that depend on those
// fields degrade gracefully when the enrichment didn't run.

export const isSuperuser = (u) => Boolean(u?.is_superuser)
export const isStaff = (u) => Boolean(u?.is_staff) || isSuperuser(u)
export const isDataEntry = (u) => u?.user_type === 'DATA_ENTRY'

// Accounts / Customers / Operations management
export const canManageAccounts = (u) => isDataEntry(u) || isSuperuser(u)
export const canDeleteEmployees = (u) => isSuperuser(u) // Superuser only
export const canManageCustomers = (u) => isDataEntry(u) || isSuperuser(u)
export const canManageOperations = (u) => isDataEntry(u) || isSuperuser(u)

// Projects: Senior FullStack dev, or admin/staff
export const isSeniorFullstack = (u) =>
  u?.user_type === 'FULLSTACK_DEV' && u?.level === 'SENIOR'
export const canManageProjects = (u) =>
  isSeniorFullstack(u) || isStaff(u) || isSuperuser(u)

// Chat: managers can create groups / direct chats and add members
export const isChatManager = (u) => isStaff(u) || isSuperuser(u)

// Display helper for the user's full name (falls back to username)
export const displayName = (u) => {
  if (!u) return ''
  const full = [u.first_name, u.last_name].filter(Boolean).join(' ').trim()
  return full || u.username || ''
}

export const initialsOf = (u) => {
  if (!u) return '?'
  const full = displayName(u)
  const parts = full.split(' ').filter(Boolean)
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
  return (full[0] || '?').toUpperCase()
}
