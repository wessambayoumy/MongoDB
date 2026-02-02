import { testConnection } from "./db/connection.js";
import express from "express";
import bookRouter from "./modules/book/book.controller.js";
import collectionRouter from "./modules/collection/collection.controller.js";
import logRouter from "./modules/log/log.controller.js";
const app = express();
const port = 3000;

const bootstrap = () => {
  app.use(express.json());

  testConnection();

  app.use("/logs", logRouter);
  app.use("/books", bookRouter);
  app.use("/collection", collectionRouter);

  app.use("{/*demo}", (req, res) => {
    res.status(404).json({ message: "Page not found" });
  });
  app.listen(port, () => console.log(`listening on http://localhost:${port}`));
};

export default bootstrap;
