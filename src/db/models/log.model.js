import { db } from "../connection.js";

const logModel = db.collection("logs", { capped: true, size: 1000 });

export default logModel