import express from "express";
import cors from "cors";
import { logger } from "./middlewares/logger.js";
import bookRoutes from "./routes/bookRoutes.js";
import { config } from "./config/index.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(cors());
app.use(logger);

const publicPath = path.join(__dirname, "../public");
app.use(express.static(publicPath));

app.use("/books", bookRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
});

export default app;

