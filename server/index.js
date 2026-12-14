
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

const cors = require('cors');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');

// Middleware
app.use(cors({
  origin: [
    'http://localhost:5173',
    // 'https://mern-book-store-client.vercel.app',
    // 'https://bookstore.nishantpatil.me',
    'https://vignesh-online-bookstore.vercel.app'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));

app.use(cookieParser());
app.use(morgan('dev'));
app.use(express.json());

// Health Check Route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Online BookStore API is running!'
  });
});

// DB Connection
const connectionWithDB = require('./connection/DB');
connectionWithDB();

// Routes
const bookRoute = require('./routes/bookRoute');
const authRoute = require('./routes/authRoute');
const adminRoute = require('./routes/adminRoute');
const reviewRoute = require('./routes/reviewRoute');
const wishlistRoute = require('./routes/wishlistRoute');

app.use('/api/v1', bookRoute);
app.use('/api/v1/auth', authRoute);
app.use('/api/v1/admin', adminRoute);
app.use('/api/v1/reviews', reviewRoute);
app.use('/api/v1/wishlist', wishlistRoute);

// Start Server
app.listen(port, () => {
  console.log(`BookStore server listening on port ${port}`);
});
