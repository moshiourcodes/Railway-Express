import express, { type Express, type Request, type Response } from "express"
import { toNodeHandler } from "better-auth/node"

import { auth } from "./config/auth.ts"
import router from "./routes/index.ts"

const app: Express = express()

// Better Auth owns /api/auth/* — registration, sign-in, sign-out and sessions.
app.all("/api/auth/*splat", toNodeHandler(auth))

app.use(express.json())
app.use("/api/v1", router)

app.get("/", (_req: Request, res: Response) => {
  res.send("rail body ")
})

export default app
