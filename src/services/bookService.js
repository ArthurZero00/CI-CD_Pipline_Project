import fs from "fs/promises";
import { config } from "../config/index.js";

export async function readBooks() {
  try {
    const content = await fs.readFile(config.dataFile, "utf8");
    return JSON.parse(content);
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

export async function writeBooks(books) {
  const dataDir = config.dataFile.substring(0, config.dataFile.lastIndexOf('/'));
  try {
    await fs.mkdir(dataDir, { recursive: true });
  } catch (err) {
  }
  await fs.writeFile(config.dataFile, JSON.stringify(books, null, 2));
}

export async function findBookById(id) {
  const books = await readBooks();
  return books.find(book => book.id === id) || null;
}

