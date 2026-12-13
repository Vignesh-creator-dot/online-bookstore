
const Review = require('../models/Review');
const Book = require('../models/bookModel');

// ==========================================
// 1. ADD A REVIEW
// ==========================================
exports.addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const bookId = req.params.bookId;
    const userId = req.user.id;

    if (!rating || !comment || !comment.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Rating and comment are required',
      });
    }

    if (!Number.isInteger(Number(rating)) || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5',
      });
    }

    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found',
      });
    }

    const review = await Review.create({
      book: bookId,
      user: userId,
      rating: Number(rating),
      comment: comment.trim(),
    });

    const populatedReview = await Review.findById(review._id)
      .populate('user', 'name');

    res.status(201).json({
      success: true,
      message: 'Review added successfully',
      review: populatedReview,
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this book',
      });
    }

    console.error('Add Review Error:', error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// 2. GET REVIEWS OF A PARTICULAR BOOK
// ==========================================
exports.getBookReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      book: req.params.bookId,
    })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    const totalReviews = reviews.length;

    const averageRating =
      totalReviews > 0
        ? reviews.reduce((sum, review) => sum + review.rating, 0) /
          totalReviews
        : 0;

    res.status(200).json({
      success: true,
      totalReviews,
      averageRating: Number(averageRating.toFixed(1)),
      reviews,
    });

  } catch (error) {
    console.error('Get Book Reviews Error:', error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// 3. UPDATE OWN REVIEW
// ==========================================
exports.updateReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const review = await Review.findById(req.params.reviewId);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found',
      });
    }

    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You can update only your own review',
      });
    }

    if (rating !== undefined) {
      if (
        !Number.isInteger(Number(rating)) ||
        rating < 1 ||
        rating > 5
      ) {
        return res.status(400).json({
          success: false,
          message: 'Rating must be between 1 and 5',
        });
      }

      review.rating = Number(rating);
    }

    if (comment !== undefined) {
      if (!comment.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Review comment cannot be empty',
        });
      }

      review.comment = comment.trim();
    }

    await review.save();

    const updatedReview = await Review.findById(review._id)
      .populate('user', 'name');

    res.status(200).json({
      success: true,
      message: 'Review updated successfully',
      review: updatedReview,
    });

  } catch (error) {
    console.error('Update Review Error:', error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// 4. DELETE OWN REVIEW
// ==========================================
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.reviewId);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found',
      });
    }

    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You can delete only your own review',
      });
    }

    await Review.findByIdAndDelete(req.params.reviewId);

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully',
    });

  } catch (error) {
    console.error('Delete Review Error:', error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// 5. GET AVERAGE RATINGS OF ALL BOOKS
// ==========================================
exports.getAllBookRatings = async (req, res) => {
  try {
    const ratings = await Review.aggregate([
      {
        $group: {
          _id: '$book',
          averageRating: {
            $avg: '$rating',
          },
          totalReviews: {
            $sum: 1,
          },
        },
      },
    ]);

    const formattedRatings = ratings.map((item) => ({
      bookId: item._id,
      averageRating: Number(item.averageRating.toFixed(1)),
      totalReviews: item.totalReviews,
    }));

    res.status(200).json({
      success: true,
      ratings: formattedRatings,
    });

  } catch (error) {
    console.error('Get All Book Ratings Error:', error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
