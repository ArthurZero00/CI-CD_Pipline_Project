import express from "express";
import * as bookController from "../controllers/bookController.js";
import { validateBook } from "../middlewares/validationBook.js";

const router = express.Router();

router.get("/", bookController.getAllBooks);
router.get("/:id", bookController.getBookById);
router.post("/", validateBook, bookController.createBook);
router.put("/", validateBook, bookController.updateBook);
router.delete("/:id", bookController.deleteBook);

export default router;

