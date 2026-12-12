import { Router } from "express"

import { getUsers, patchUserRole } from "./user.controller.ts"

export const userRouter = Router()

userRouter.get("/users", getUsers)
userRouter.patch("/users/:userId/role", patchUserRole)
