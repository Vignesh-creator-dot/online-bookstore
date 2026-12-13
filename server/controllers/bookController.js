
const bigPromise = require("../middlewares/bigPromise");
const customError = require("../utils/customError");
const bookModel = require("../models/bookModel");

// 1. Home
exports.home = bigPromise(async (req, res, next) => {
    res.status(200).json({
        success: true,
        message: "Welcome to the home page"
    });
});

// 2. Create Book
exports.createBook = bigPromise(async (req, res, next) => {
    const {
        title,
        author,
        genre,
        year,
        pages,
        publisher,
        image
    } = req.body;

    if (!title || !author || !genre || !publisher) {
        return next(
            new customError(
                "Please provide title, author, genre and publisher",
                400
            )
        );
    }

    if (year !== undefined && (!Number.isInteger(year) || year <= 0)) {
        return next(new customError("Year must be a valid positive integer", 400));
    }

    if (pages !== undefined && (!Number.isInteger(pages) || pages <= 0)) {
        return next(new customError("Pages must be a valid positive integer", 400));
    }

    const book = await bookModel.create({
        title,
        author,
        genre,
        year,
        pages,
        publisher,
        image
    });

    res.status(201).json({
        success: true,
        message: "Book created successfully",
        data: book
    });
});

// 3. Get All Books
exports.getAllBooks = bigPromise(async (req, res, next) => {
    const books = await bookModel.find();

    res.status(200).json({
        success: true,
        count: books.length,
        data: books
    });
});

// 4. Get Single Book
exports.getSingleBook = bigPromise(async (req, res, next) => {
    const bookId = req.params.id;

    if (!bookId.match(/^[0-9a-fA-F]{24}$/)) {
        return next(new customError("Invalid book ID", 400));
    }

    const book = await bookModel.findById(bookId);

    if (!book) {
        return next(
            new customError(`Book with id ${bookId} not found`, 404)
        );
    }

    res.status(200).json({
        success: true,
        data: book
    });
});

// 5. Update Book
exports.updateBook = bigPromise(async (req, res, next) => {
    const bookId = req.params.id;

    if (!bookId.match(/^[0-9a-fA-F]{24}$/)) {
        return next(new customError("Invalid book ID", 400));
    }

    const allowedFields = [
        "title",
        "author",
        "genre",
        "year",
        "pages",
        "publisher",
        "image"
    ];

    const updates = {};

    for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
            updates[field] = req.body[field];
        }
    }

    if (Object.keys(updates).length === 0) {
        return next(
            new customError("Please provide at least one field to update", 400)
        );
    }

    if (
        updates.year !== undefined &&
        (!Number.isInteger(updates.year) || updates.year <= 0)
    ) {
        return next(new customError("Year must be a valid positive integer", 400));
    }

    if (
        updates.pages !== undefined &&
        (!Number.isInteger(updates.pages) || updates.pages <= 0)
    ) {
        return next(new customError("Pages must be a valid positive integer", 400));
    }

    const updatedBook = await bookModel.findByIdAndUpdate(
        bookId,
        { $set: updates },
        {
            new: true,
            runValidators: true
        }
    );

    if (!updatedBook) {
        return next(
            new customError(`Book with id ${bookId} not found`, 404)
        );
    }

    res.status(200).json({
        success: true,
        message: "Book updated successfully",
        data: updatedBook
    });
});

// 6. Delete Book
exports.deleteBook = bigPromise(async (req, res, next) => {
    const bookId = req.params.id;

    if (!bookId.match(/^[0-9a-fA-F]{24}$/)) {
        return next(new customError("Invalid book ID", 400));
    }

    const deletedBook = await bookModel.findByIdAndDelete(bookId);

    if (!deletedBook) {
        return next(
            new customError(`Book with id ${bookId} not found`, 404)
        );
    }

    res.status(200).json({
        success: true,
        message: "Book deleted successfully"
    });
});
