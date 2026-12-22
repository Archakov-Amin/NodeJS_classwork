class Admin {
    checkAdmin(req, res, next) {
        if (req.user.role !== "admin") {
            return res.status(403).json({ message: "Доступ только для администратора" });
        }
        next();
    }
}

export default new Admin();