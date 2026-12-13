
const mongoose = require('mongoose');

const BookSchema = mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Book title is required'],
        maxlength: [50, 'Book title cannot exceed 50 characters'],
        unique: true,
        trim: true
    },

    author: {
        type: String,
        required: [true, 'Book author is required'],
        maxlength: [100, 'Book author cannot exceed 100 characters'],
        trim: true
    },

    genre: {
        type: String,
        required: true,
        trim: true
    },

    year: {
        type: Number
    },

    pages: {
        type: Number
    },

    publisher: {
        type: String,
        required: true,
        trim: true
    },

    image: {
        type: String,
        default: ''
    },

    create_date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Book', BookSchema);
