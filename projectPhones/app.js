import express from "express";
import path from "path";
import cors from "cors";
import fileUpload from "express-fileupload";
import { fileURLToPath } from "url";

import userRoutes from "./src/routes/userRoutes.js";
import productRoutes from "./src/routes/productRoutes.js";
import connectDB from "./src/config/db.js";

connectDB()

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 5000;
const app = express();
app.use(cors());
app.use(express.json());
app.use(fileUpload({}));
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));
app.use("/api/user", userRoutes);
app.use("/api/product", productRoutes);

app.listen(PORT, () => {
    console.log("Сервер успешно запущен на порту: " + PORT);
});