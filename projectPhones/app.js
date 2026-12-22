import express from "express";
import path from "path";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import fileUpload from "express-fileupload";
import { fileURLToPath } from "url";

import userRoutes from "./src/routes/userRoutes.js";
import productRoutes from "./src/routes/productRoutes.js";
import categoryRoutes from "./src/routes/categoryRoutes.js";
import reviewRoutes from "./src/routes/reviewRoutes.js";
import connectDB from "./src/config/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 5000;

const app = express();
// Обворачиваем Express в HTTP
const server = http.createServer(app);
// Натсраиваем Socket
const io = new Server(server, {
    cors: { origin: "*" } // Разрешаем взаимосвязь с локальной разработкой
});

app.use(cors());
app.use(express.json());
app.use(fileUpload({}));
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));

// Передаём статические файлы из папки (например, HTML файлы)
app.use(express.static(path.join(__dirname, "public")));

io.on("connect", (socket) => {
    console.log("Клиент подключился", socket.id);

    socket.on("Отзыв", (msg) => {
        console.log("Сообщение: ", msg);
        io.emit("Отзыв", msg)
    })
    
    socket.on("disconnect", () => {
        console.log("Клиент отключился", socket.id);
    })
})

connectDB()

app.use("/api/user", userRoutes);
app.use("/api/product", productRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/review", reviewRoutes);

server.listen(PORT, () => {
    console.log("Сервер успешно запущен на порту: " + PORT);
});