import Category from "../models/Category.js";

class CategoryController {
    async Create(req, res) {
        try {
            const { name, description } = req.body;
            if (!name) {
                return res.status(400).json({ message: "Заполните название категории" });
            }

            const existing = await Category.findOne({ name });
            if (existing) {
                return res.status(400).json({ message: "Такая категория уже существует" });
            }

            const category = await Category.create({ name, description });

            res.status(201).json(category);
        } catch (err) {
            console.log("Ошибка при создании категории: " + err);
            return res.status(500).json({ message: "Ошибка при создании категории" });
        }
    }

    async GetAll(req, res) {
        try {
            const categories = await Category.find();
            res.status(200).json(categories);
        } catch (err) {
            console.log("Ошибка при получении категории: " + err);
            return res.status(500).json({ message: "Ошибка при получении категории" });
        }
    }
};

export default new CategoryController();