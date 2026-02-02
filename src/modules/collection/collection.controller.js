import { Router } from "express";
import { createAuthorsCollection, createBooksCollection, createBooksIndex, createCappedLogs } from "./collection.service.js";


const collectionRouter = Router();

collectionRouter.post("/books", createBooksCollection);
collectionRouter.post("/authors", createAuthorsCollection);
collectionRouter.post("/logs/capped", createCappedLogs);
collectionRouter.post("/books/index", createBooksIndex);



export default collectionRouter;
