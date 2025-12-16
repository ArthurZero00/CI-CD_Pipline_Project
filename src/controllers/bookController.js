import { v4 } from "uuid";
import * as bookService from "../services/bookService.js";

export async function getAllBooks(req, res) {
  try {
    const books = await bookService.readBooks();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve books" });
  }
}

export async function getBookById(req, res) {
  try {
    const { id } = req.params;
    const book = await bookService.findBookById(id);
    
    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }
    
    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve book" });
  }
}

export async function createBook(req, res) {
  try {
    const books = await bookService.readBooks();
    const newBook = {
      id: v4(),
      title: req.body.title.trim(),
      author: req.body.author.trim(),
      year: req.body.year
    };

    books.push(newBook);
    await bookService.writeBooks(books);
    res.status(201).json({ success: "Book successfully added!" });
  } catch (error) {
    res.status(500).json({ error: "Failed to create book" });
  }
}

export async function updateBook(req, res) {
  try {
    const books = await bookService.readBooks();
    const index = books.findIndex(book => book.id === req.body.id);
    
    if (index === -1) {
      return res.status(404).json({ error: "Book not found" });
    }
    
    books[index].title = req.body.title.trim();
    books[index].author = req.body.author.trim();
    books[index].year = req.body.year;
    
    await bookService.writeBooks(books);
    res.status(200).json({ success: "Book successfully updated!" });
  } catch (error) {
    res.status(500).json({ error: "Failed to update book" });
  }
}

export async function deleteBook(req, res) {
  try {
    const books = await bookService.readBooks();
    const { id } = req.params;
    const filtered = books.filter(book => book.id !== id);
    
    if (books.length === filtered.length) {
      return res.status(404).json({ error: "Book not found!" });
    }
    
    await bookService.writeBooks(filtered);
    res.status(200).json({ success: "Book successfully deleted!" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete book" });
  }
}

