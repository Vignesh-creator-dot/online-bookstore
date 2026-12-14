
import { Link } from 'react-router-dom';
import { PiBookOpenTextLight } from 'react-icons/pi';
import { BiUserCircle, BiShow } from 'react-icons/bi';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineDelete } from 'react-icons/md';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import BookModal from './BookModal';

const BookSingleCard = ({ book }) => {
  const [showModal, setShowModal] = useState(false);
  const [imageError, setImageError] = useState(false);

  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);

  // Wishlist states
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [wishlistItemId, setWishlistItemId] = useState(null);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [wishlistMessage, setWishlistMessage] = useState('');

  const token = localStorage.getItem('token');

  // Fetch book average rating
  useEffect(() => {
    const fetchRating = async () => {
      try {
        const response = await fetch(
          `https://online-bookstore-9kw3.onrender.com/api/v1/reviews/${book._id}`
        );

        const data = await response.json();

        if (response.ok) {
          setAverageRating(data.averageRating || 0);
          setTotalReviews(data.totalReviews || 0);
        }
      } catch (error) {
        console.error('Rating fetch error:', error);
      }
    };

    fetchRating();
  }, [book._id]);

  // Check whether book exists in wishlist
  useEffect(() => {
    const fetchWishlist = async () => {
      if (!token) {
        setIsWishlisted(false);
        setWishlistItemId(null);
        return;
      }

      try {
        const response = await fetch(
          'https://online-bookstore-9kw3.onrender.com/api/v1/wishlist',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.ok) {
          const wishlistItem = data.wishlist.find(
            (item) => item.book?._id === book._id
          );

          if (wishlistItem) {
            setIsWishlisted(true);
            setWishlistItemId(wishlistItem._id);
          } else {
            setIsWishlisted(false);
            setWishlistItemId(null);
          }
        }
      } catch (error) {
        console.error('Wishlist fetch error:', error);
      }
    };

    fetchWishlist();
  }, [book._id, token]);

  // Add or remove book from wishlist
  const handleWishlist = async () => {
    if (!token) {
      setWishlistMessage('Please login to use wishlist');
      return;
    }

    if (wishlistLoading) return;

    setWishlistLoading(true);
    setWishlistMessage('');

    try {
      if (isWishlisted) {
        // Remove from wishlist
        const response = await fetch(
          `https://online-bookstore-9kw3.onrender.com/api/v1/wishlist/${wishlistItemId}`,
          {
            method: 'DELETE',
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to remove book');
        }

        setIsWishlisted(false);
        setWishlistItemId(null);
        setWishlistMessage('Removed from wishlist');
      } else {
        // Add to wishlist
        const response = await fetch(
          'https://online-bookstore-9kw3.onrender.com/api/v1/wishlist/add',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              bookId: book._id,
            }),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to add book');
        }

        setIsWishlisted(true);
        setWishlistItemId(data.wishlistItem._id);
        setWishlistMessage('Added to wishlist ❤️');
      }
    } catch (error) {
      console.error('Wishlist error:', error);
      setWishlistMessage(error.message);
    } finally {
      setWishlistLoading(false);
    }
  };

  return (
    <div className="group h-full flex flex-col rounded-xl border border-gray-200 bg-white p-3 shadow-sm hover:shadow-md transition-all duration-300">

      {/* Book Image and Details */}
      <div className="flex gap-3 flex-1">

        {/* Book Cover */}
        <div className="w-[100px] h-[140px] shrink-0 overflow-hidden rounded-md bg-gray-50">
          {book.image && !imageError ? (
            <img
              src={book.image}
              alt={`${book.title} cover`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <PiBookOpenTextLight className="text-4xl text-gray-300" />
            </div>
          )}
        </div>

        {/* Book Information */}
        <div className="flex-1 min-w-0">

          {/* Title and Year */}
          <div className="flex justify-between items-start gap-1 mb-2">
            <h2 className="text-sm font-bold text-gray-800 leading-snug line-clamp-2">
              {book.title}
            </h2>

            <span className="shrink-0 rounded-full bg-red-100 px-2 py-1 text-[10px] font-semibold text-red-700">
              {book.year}
            </span>
          </div>

          {/* Author */}
          <div className="flex items-center gap-1.5 text-gray-600 mb-2">
            <BiUserCircle className="shrink-0 text-base text-blue-500" />
            <p className="text-xs line-clamp-2">{book.author}</p>
          </div>

          {/* Average Rating */}
          {totalReviews > 0 && (
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-yellow-500 text-sm">★</span>

              <span className="text-sm font-bold text-gray-800">
                {averageRating.toFixed(1)}
              </span>

              <span className="text-[11px] text-gray-400">
                Average Rating
              </span>
            </div>
          )}

          {/* Other Details */}
          <div className="space-y-1.5 text-xs text-gray-500">
            <p>
              <span className="font-semibold text-gray-700">Genre:</span>{' '}
              {book.genre}
            </p>

            <p>
              <span className="font-semibold text-gray-700">Publisher:</span>{' '}
              {book.publisher}
            </p>

            <p>
              <span className="font-semibold text-gray-700">Pages:</span>{' '}
              {book.pages || 'N/A'}
            </p>
          </div>

        </div>
      </div>

      {/* Wishlist Message */}
      {wishlistMessage && (
        <p className="text-center text-xs text-gray-600 mt-2">
          {wishlistMessage}
        </p>
      )}

      {/* Action Buttons */}
      <div className="grid grid-cols-5 items-center border-t border-gray-100 pt-2 mt-3">

        {/* Wishlist */}
        <button
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          onClick={handleWishlist}
          disabled={wishlistLoading}
          className="flex justify-center items-center text-red-500 hover:text-red-700 transition disabled:opacity-50"
        >
          {isWishlisted ? (
            <FaHeart className="text-lg" />
          ) : (
            <FaRegHeart className="text-lg" />
          )}
        </button>

        {/* Quick View */}
        <button
          title="Quick View"
          onClick={() => setShowModal(true)}
          className="flex justify-center text-blue-600 hover:text-blue-900 transition"
        >
          <BiShow className="text-xl" />
        </button>

        {/* Book Details */}
        <Link
          title="Book Details"
          to={`/book/${book._id}`}
          className="flex justify-center"
        >
          <BsInfoCircle className="text-lg text-green-600 hover:text-green-900 transition" />
        </Link>

        {/* Edit Book */}
        <Link
          title="Edit Book"
          to={`/update/${book._id}`}
          className="flex justify-center"
        >
          <AiOutlineEdit className="text-lg text-yellow-600 hover:text-yellow-800 transition" />
        </Link>

        {/* Delete Book */}
        <Link
          title="Delete Book"
          to={`/delete/${book._id}`}
          className="flex justify-center"
        >
          <MdOutlineDelete className="text-lg text-red-600 hover:text-red-900 transition" />
        </Link>

      </div>

      {/* Quick View Modal */}
      {showModal && (
        <BookModal
          book={book}
          onClose={() => setShowModal(false)}
        />
      )}

    </div>
  );
};

export default BookSingleCard;
