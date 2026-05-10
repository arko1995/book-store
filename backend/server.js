import express from "express";
import dotenv from "dotenv";
import connectDb from "./db/db.js";
import { MongoTopologyClosedError } from "mongodb";
import booksRouter from "./routes/books.route.js";
import cors from "cors";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.use("/", booksRouter);

app.listen(PORT, async () => {
  try {
    connectDb();
    console.log(`server running on port ${PORT}`);
  } catch (error) {
    console.log("error while starting server", error);
  }
});
