import { ObjectId } from "mongodb"

import { db } from "../../config/db.ts"

export type UserRecord = {
  id: string
  name: string
  email: string
  role: string
}

export type UserDocument = {
  _id: ObjectId
  name: string
  email: string
  role?: string
}

export const userCollection = db.collection<UserDocument>("user")

export function toUserRecord(document: UserDocument): UserRecord {
  return {
    id: String(document._id),
    name: document.name,
    email: document.email,
    role: document.role ?? "PASSENGER",
  }
}
