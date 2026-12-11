import { betterAuth } from "better-auth"
import { mongodbAdapter } from "better-auth/adapters/mongodb"

import { client, db } from "./db.ts"

export const auth = betterAuth({
  appName: "Railway Express",
  baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:5000",
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [process.env.WEB_URL ?? "http://localhost:3000"],
  database: mongodbAdapter(db, { client }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    minPasswordLength: 8,
    autoSignIn: true,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: true,
        defaultValue: "PASSENGER",
        input: false,
        returned: true,
      },
    },
  },
})
