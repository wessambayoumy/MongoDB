import { ObjectId } from "mongodb";
import logModel from "../../db/models/log.model.js";

export const insertLog = async (req, res) => {
  try {
    const { book_id, action } = req.body;
    const result = await logModel.insertOne({
      book_id: new ObjectId(book_id),
      action,
    });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
