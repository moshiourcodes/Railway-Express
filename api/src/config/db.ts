import { MongoClient } from 'mongodb';
import 'dotenv/config'

const configuredUri = process.env.MONGODB_URI?.trim();

const uri =
  configuredUri ||
  `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.vyu58ag.mongodb.net/`;

export const client = new MongoClient(uri);

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

export const db = client.db("railwayDB");

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}