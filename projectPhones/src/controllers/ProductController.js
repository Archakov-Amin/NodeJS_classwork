import Product from "../models/Product.js";
import fileService from "../services/fileService.js";

class ProductController {
    async GetAll(req, res) {
        try {
            const product = await Product.find();
            res.status(200).json(product);
        } catch (err) {
            res.status(400).json("Ошибка при получении товаров: " + err.message)
        }
    }

    async GetOne(req, res) {
        try {
            const { id } = req.params;
            const product = await Product.findById(id);
            res.status(200).json(product);
        } catch (err) {
            res.status(400).json("Ошибка при получении товара: " + err.message)
        }
    }

    async Create(req, res) {
        try {
            let filesPath = [];

            if (req.files && req.files.images) {
                const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images];

                for (const file of files) {
                    const checkFile = await fileService.saveFile(file);

                    if (!checkFile) {
                        return res.send("Ошибка при добавлении файлов: ", checkFile)
                    }

                    filesPath.push(checkFile);
                }
            }

            const { brand, model, title, description, price, quantity, storage, color, screen, camera, battery, os, cpu, ram, category } = req.body;
            const product = await Product.create({
                brand, model, title, description, price, quantity, storage, color,
                specs: { screen, camera, battery, os, cpu, ram }, category, images: filesPath, author: { id: req.user._id, firstName: req.user.firstName, lastName: req.user.lastName }
            });

            res.status(200).json(product);
        } catch (err) {
            res.status(400).json("Ошибка при создании товара: " + err.message)
        }
    }

    async Update(req, res) {
        try {
            const { id } = req.params;
            const { brand, model, title, description, price, quantity, storage, color, screen, camera, battery, os, cpu, ram, existingImages } = req.body;

            let filesPath = [];

            // 1. Получаем картинки, которые пользователь решил ОСТАВИТЬ
            if (existingImages) {
                // Фронтенд отправляет их как JSON-строку
                filesPath = JSON.parse(existingImages);
            }

            // 2. Обрабатываем НОВЫЕ картинки, если они были загружены
            if (req.files && req.files.images) {
                const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images];

                for (const file of files) {
                    const checkFile = await fileService.saveFile(file);
                    if (checkFile) {
                        filesPath.push(checkFile);
                    }
                }
            }

            // 3. Обновляем товар в базе (добавил { new: true }, чтобы возвращался обновленный объект)
            const updatedProduct = await Product.findByIdAndUpdate(id, {
                brand, model, title, description, price, quantity, storage, color,
                specs: { screen, camera, battery, os, cpu, ram },
                images: filesPath // Записываем итоговый массив картинок
            }, { new: true, runValidators: true });

            if (!updatedProduct) {
                return res.status(404).json("Такого продукта не существует!");
            }

            res.status(200).json(updatedProduct);
        } catch (err) {
            res.status(400).json("Ошибка при обновлении товара: " + err.message);
        }
    }

    async Delete(req, res) {
        try {
            const { id } = req.params;
            const deletedProduct = await Product.findByIdAndDelete(id);

            if (!deletedProduct) {
                res.status(404).json("Такого продукта не существует!");
            }

            res.status(200).json("Продукт успешно удалён!");
        } catch (err) {
            res.status(400).json("Ошибка при удалении товара: " + err.message);
        }
    }
}

export default new ProductController();