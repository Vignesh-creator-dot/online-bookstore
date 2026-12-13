const express = require('express');
const router = express.Router();

const { getDashboardStats } = require('../controllers/adminController');

const {
  isAuthenticated,
  authorizeRoles
} = require('../middlewares/authMiddleware');

router.get(
  '/stats',
  isAuthenticated,
  authorizeRoles('admin'),
  getDashboardStats
);

module.exports = router;