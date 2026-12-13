
const Book = require('../models/bookModel');
const User = require('../models/User');

// Get Admin Dashboard Statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const totalBooks = await Book.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalAdmins = await User.countDocuments({ role: 'admin' });

    const recentBooks = await Book.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      stats: {
        totalBooks,
        totalUsers,
        totalAdmins
      },
      recentBooks
    });

  } catch (error) {
    console.error('Dashboard Stats Error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to fetch dashboard statistics'
    });
  }
};
