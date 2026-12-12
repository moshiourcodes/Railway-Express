import { listUsers, updateUserRole } from "./user.repository.ts"
import type { UserRecord } from "./user.model.ts"

export const roles = ["PASSENGER", "OPERATOR", "ADMIN"] as const

export type Role = (typeof roles)[number]

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && roles.includes(value as Role)
}

export function isValidUserId(value: unknown): value is string {
  return typeof value === "string" && /^[a-fA-F0-9]{24}$/.test(value)
}

export async function loadUsers(): Promise<UserRecord[]> {
  return listUsers()
}

export async function changeUserRole(
  userId: string,
  role: Role,
): Promise<UserRecord | null> {
  return updateUserRole(userId, role)
}
