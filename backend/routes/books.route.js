import express from "express";
import {
  createBook,
  deleteBook,
  getAllBook,
  getSingleBook,
  updateBook,
} from "../controller/books.controller.js";
const router = express.Router();

router.post("/books", createBook);
router.get("/books", getAllBook);
router.get("/books/:id", getSingleBook);
router.put("/books/:id", updateBook);
router.delete("/books/:id", deleteBook);

export default router;
