import { Router } from "express";
import {
  getRecentBooksSorted,
  getRecentBooksProjection,
  getBooksGenresUnwound,
  getBooksWithLogs,
  deleteBeforeYear,
  excludeGenres,
  findByGenre,
  findByTitle,
  findByYearRange,
  insertManyBooks,
  insertOneBook,
  skipLimitSort,
  updateBookYear,
  yearIsInteger,
} from "./book.service.js";

const bookRouter = Router();

bookRouter.post("/", insertOneBook);
bookRouter.post("/batch", insertManyBooks);
bookRouter.patch("/:title", updateBookYear);
bookRouter.get("/title", findByTitle);
bookRouter.get("/year", findByYearRange);
bookRouter.get("/genre", findByGenre);
bookRouter.get("/skip-limit", skipLimitSort);
bookRouter.get("/year-integer", yearIsInteger);
bookRouter.get("/exclude-genres", excludeGenres);
bookRouter.delete("/before-year", deleteBeforeYear);
bookRouter.get("/aggregate1", getRecentBooksSorted);
bookRouter.get("/aggregate2", getRecentBooksProjection);
bookRouter.get("/aggregate3", getBooksGenresUnwound);
bookRouter.get("/aggregate4", getBooksWithLogs);

export default bookRouter;
