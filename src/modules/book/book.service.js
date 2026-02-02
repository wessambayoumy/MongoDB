import { bookModel } from "../../db/models/book.model.js";
import { collectionModel } from "../../db/models/collection.model.js";

export const insertOneBook = async (req, res) => {
  try {
    const { book } = req.body;
    const result = await bookModel.insertOne(book);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const insertManyBooks = async (req, res) => {
  try {
    const { books } = req.body;
    const result = await bookModel.insertMany(books);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateBookYear = async (req, res) => {
  try {
    const { title } = req.params;
    const result = await bookModel.updateOne(
      { title },
      { $set: { year: 2022 } },
    );
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const findByTitle = async (req, res) => {
  try {
    const { title } = req.query;
    const book = await bookModel.findOne({ title });
    res.json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const findByYearRange = async (req, res) => {
  try {
    const { from, to } = req.query;
    const books = await bookModel
      .find({ year: { $gte: +from, $lte: +to } })
      .toArray();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const findByGenre = async (req, res) => {
  try {
    const { genre } = req.query;
    const books = await bookModel.find({ genres: genre }).toArray();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const skipLimitSort = async (req, res) => {
  try {
    const books = await bookModel
      .find()
      .sort({ year: -1 })
      .skip(2)
      .limit(3)
      .toArray();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const yearIsInteger = async (req, res) => {
  try {
    const books = await bookModel.find({ year: { $type: "int" } }).toArray();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const excludeGenres = async (req, res) => {
  try {
    const books = await bookModel
      .find({ genres: { $nin: ["Horror", "Science Fiction"] } })
      .toArray();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteBeforeYear = async (req, res) => {
  try {
    const { year } = req.query;
    const result = await bookModel.deleteMany({ year: { $lt: +year } });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getRecentBooksSorted = async (req, res) => {
  try {
    const data = await bookModel
      .aggregate([{ $match: { year: { $gt: 2000 } } }, { $sort: { year: -1 } }])
      .toArray();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getRecentBooksProjection = async (req, res) => {
  try {
    const data = await bookModel
      .aggregate([
        { $match: { year: { $gt: 2000 } } },
        { $project: { _id: 0, title: 1, author: 1, year: 1 } },
      ])
      .toArray();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getBooksGenresUnwound = async (req, res) => {
  try {
    const data = await bookModel
      .aggregate([
        { $unwind: "$genres" },
        { $project: { _id: 0, title: 1, genres: 1 } },
      ])
      .toArray();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getBooksWithLogs = async (req, res) => {
  try {
    const data = await collectionModel
      .aggregate([
        {
          $lookup: {
            from: "logs",
            localField: "_id",
            foreignField: "book_id",
            as: "logs",
          },
        },
      ])
      .toArray();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
