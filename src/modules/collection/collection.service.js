import { db } from "../../db/connection.js";
import { bookModel } from "../../db/models/book.model.js";

export const createBooksCollection = async (req, res) => {
  try {
    await db.createCollection("books", {
      validator: {
        $jsonSchema: {
          required: ["title"],
          properties: {
            title: { bsonType: "string", minLength: 1 },
          },
        },
      },
    });
    res.json({ message: "Books collection created" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createAuthorsCollection = async (req, res) => {
  try {
    await db.collection("authors").insertOne({ name: "wes" });
    res.json({ message: "Authors collection created implicitly" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createCappedLogs = async (req, res) => {
  try {
    await db.createCollection("logs", {
      capped: true,
      size: 1048576,
    });
    res.json({ message: "Capped logs collection created" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createBooksIndex = async (req, res) => {
  try {
    await bookModel.createIndex({ title: 1 });
    res.json({ message: "Index created on title" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
