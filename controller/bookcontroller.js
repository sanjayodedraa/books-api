const bookService = require("../services/bookservices");

const createBook = async (req, res, next) => {

    try {

        const { title, author_id } = req.body;

        const book = await bookService.createBook(
            title,
            author_id
        );

        res.status(201).json({
            message: "book uploaded",
            book
        });

    } catch (err) {
        next(err);
    }
};

module.exports = {
    createBook
};