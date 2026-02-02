import { Router } from "express";
import { insertLog } from "./log.service.js";

const logRouter = Router();

logRouter.post("/", insertLog);

export default logRouter;
