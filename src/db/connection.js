import { MongoClient } from "mongodb";
const client = new MongoClient("mongodb://localhost:27017");

export const db = client.db("library");

export const testConnection = async () => {
  try {
    await client.connect();
    console.log("connected successfully");
  } catch (error) {
    console.log("failed to connect", { error });
  }
};
