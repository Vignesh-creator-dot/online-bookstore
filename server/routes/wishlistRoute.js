const express = require('express');
const router = express.Router();

const {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
} = require('../controllers/wishlistController');

const { isAuthenticated } = require('../middlewares/authMiddleware');

// Add book to wishlist
router.post('/add', isAuthenticated, addToWishlist);

// Get logged-in user's wishlist
router.get('/', isAuthenticated, getWishlist);

// Remove book from wishlist
router.delete('/:id', isAuthenticated, removeFromWishlist);

module.exports = router;