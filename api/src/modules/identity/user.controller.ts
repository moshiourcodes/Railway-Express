import type { Request, Response } from "express"

import { getSessionUser } from "./session.service.ts"
import {
  changeUserRole,
  isRole,
  isValidUserId,
  loadUsers,
} from "./user.service.ts"

function unauthenticated(response: Response) {
  return response.status(401).json({
    error: {
      code: "UNAUTHENTICATED",
      message: "Sign in to continue.",
    },
  })
}

export async function getUsers(_request: Request, response: Response) {
  const sessionUser = await getSessionUser(_request)
  if (!sessionUser) {
    return unauthenticated(response)
  }

  const users = await loadUsers()
  return response.json({ users })
}

export async function patchUserRole(request: Request, response: Response) {
  const sessionUser = await getSessionUser(request)
  if (!sessionUser) {
    return unauthenticated(response)
  }

  const { userId } = request.params
  const body = request.body as Record<string, unknown> | undefined

  if (
    !isValidUserId(userId) ||
    !body ||
    Object.keys(body).some((key) => key !== "role") ||
    !isRole(body.role)
  ) {
    return response.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: "Provide only an allowed role: PASSENGER, OPERATOR or ADMIN.",
      },
    })
  }

  const updated = await changeUserRole(userId, body.role)
  if (!updated) {
    return response.status(404).json({
      error: { code: "NOT_FOUND", message: "User not found." },
    })
  }

  return response.json(updated)
}
