
const express = require("express");
const router = express.Router();

const bigPromise = require("../middlewares/bigPromise");

const {
  home,
  createBook,
  getAllBooks,
  getSingleBook,
  updateBook,
  deleteBook
} = require("../controllers/bookController");

const {
  isAuthenticated,
  authorizeRoles
} = require("../middlewares/authMiddleware");

// Public Routes
router.route("/").get(home);
router.route("/allbooks").get(getAllBooks);
router.route("/book/:id").get(getSingleBook);

// Admin Only Routes
router.route("/create")
  .post(isAuthenticated, authorizeRoles("admin"), createBook);

router.route("/update/:id")
  .put(isAuthenticated, authorizeRoles("admin"), updateBook);

router.route("/delete/:id")
  .delete(isAuthenticated, authorizeRoles("admin"), deleteBook);

module.exports = router;
