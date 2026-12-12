import { ObjectId } from "mongodb"

import { toUserRecord, userCollection, type UserRecord } from "./user.model.ts"

export async function listUsers(): Promise<UserRecord[]> {
  const documents = await userCollection
    .find({}, { projection: { name: 1, email: 1, role: 1 } })
    .toArray()

  return documents.map(toUserRecord)
}

export async function updateUserRole(
  userId: string,
  role: string,
): Promise<UserRecord | null> {
  const document = await userCollection.findOneAndUpdate(
    { _id: new ObjectId(userId) },
    { $set: { role, updatedAt: new Date().toISOString() } },
    { returnDocument: "after" },
  )

  return document ? toUserRecord(document) : null
}
