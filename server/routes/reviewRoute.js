
const express = require('express');
const router = express.Router();

const {
  addReview,
  getBookReviews,
  updateReview,
  deleteReview,
  getAllBookRatings,
} = require('../controllers/reviewController');

const { isAuthenticated } = require('../middlewares/authMiddleware');

// All book ratings
router.get('/summary', getAllBookRatings);

// Particular book reviews
router.get('/:bookId', getBookReviews);

// Add review
router.post('/:bookId', isAuthenticated, addReview);

// Update review
router.put('/:reviewId', isAuthenticated, updateReview);

// Delete review
router.delete('/:reviewId', isAuthenticated, deleteReview);

module.exports = router;
