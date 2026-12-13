
const express = require('express');
const router = express.Router();

const {
  registerUser,
  loginUser
} = require('../controllers/authController');

// Signup Route
router.post('/signup', registerUser);

// Login Route
router.post('/login', loginUser);

// Logout
router.post('/logout', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Logged out successfully'
  });
});

module.exports = router;
