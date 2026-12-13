
const Wishlist = require('../models/Wishlist');
const Book = require('../models/bookModel');

// ==========================================
// 1. ADD BOOK TO WISHLIST
// ==========================================
exports.addToWishlist = async (req, res) => {
  try {
    const userId = req.user.id;
    const { bookId } = req.body;

    if (!bookId) {
      return res.status(400).json({
        success: false,
        message: 'Book ID is required',
      });
    }

    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found',
      });
    }

    const existingItem = await Wishlist.findOne({
      user: userId,
      book: bookId,
    });

    if (existingItem) {
      return res.status(400).json({
        success: false,
        message: 'Book already exists in your wishlist',
      });
    }

    const wishlistItem = await Wishlist.create({
      user: userId,
      book: bookId,
    });

    res.status(201).json({
      success: true,
      message: 'Book added to wishlist successfully',
      wishlistItem,
    });

  } catch (error) {
    console.error('Add Wishlist Error:', error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// 2. GET USER WISHLIST
// ==========================================
exports.getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.find({
      user: req.user.id,
    })
      .populate('book')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalItems: wishlist.length,
      wishlist,
    });

  } catch (error) {
    console.error('Get Wishlist Error:', error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// 3. REMOVE BOOK FROM WISHLIST
// ==========================================
exports.removeFromWishlist = async (req, res) => {
  try {
    const wishlistItem = await Wishlist.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!wishlistItem) {
      return res.status(404).json({
        success: false,
        message: 'Wishlist item not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book removed from wishlist successfully',
    });

  } catch (error) {
    console.error('Remove Wishlist Error:', error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
