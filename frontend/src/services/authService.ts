
import type { StaffUser } from '../types/api'

const TOKEN_KEY = 'handoverguard_access_token'
const USER_KEY = 'handoverguard_user'

export function saveAuthSession(
  token: string,
  user: StaffUser
): void {
  sessionStorage.setItem(TOKEN_KEY, token)
  sessionStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function getAuthToken(): string | null {
  return sessionStorage.getItem(TOKEN_KEY)
}

export function getCurrentUser(): StaffUser | null {
  const storedUser = sessionStorage.getItem(USER_KEY)

  if (!storedUser) return null

  try {
    return JSON.parse(storedUser) as StaffUser
  } catch {
    sessionStorage.removeItem(USER_KEY)
    return null
  }
}

export function clearAuthSession(): void {
  sessionStorage.removeItem(TOKEN_KEY)
  sessionStorage.removeItem(USER_KEY)
}

export function isAuthenticated(): boolean {
  return Boolean(getAuthToken())
}
