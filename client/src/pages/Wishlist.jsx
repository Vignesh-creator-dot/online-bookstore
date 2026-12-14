
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaRegTrashAlt } from 'react-icons/fa';
import { PiBookOpenTextLight } from 'react-icons/pi';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  // Fetch wishlist
  const fetchWishlist = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        'https://online-bookstore-9kw3.onrender.com/api/v1/wishlist',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch wishlist');
      }

      setWishlist(data.wishlist || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchWishlist();
    } else {
      setLoading(false);
      setError('Please login to view your wishlist.');
    }
  }, []);

  // Remove book from wishlist
  const handleRemove = async (wishlistId) => {
    try {
      const response = await fetch(
        `https://online-bookstore-9kw3.onrender.com/api/v1/wishlist/${wishlistId}`,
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

      setWishlist((prev) =>
        prev.filter((item) => item._id !== wishlistId)
      );
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading wishlist...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-10">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex items-center gap-3 mb-8">
          <FaHeart className="text-3xl text-red-500" />

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              My Wishlist
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Your favourite books in one place
            </p>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg">
            {error}
            {!token && (
              <Link
                to="/login"
                className="ml-2 underline font-semibold"
              >
                Login
              </Link>
            )}
          </div>
        )}

        {/* Wishlist Count */}
        {!error && (
          <p className="text-gray-600 mb-6">
            {wishlist.length} {wishlist.length === 1 ? 'book' : 'books'} saved
          </p>
        )}

        {/* Empty Wishlist */}
        {!error && wishlist.length === 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center shadow-sm">
            <FaHeart className="text-5xl text-gray-200 mx-auto mb-4" />

            <h2 className="text-xl font-bold text-gray-700 mb-2">
              Your wishlist is empty
            </h2>

            <p className="text-gray-500 mb-6">
              Explore books and add your favourites here.
            </p>

            <Link
              to="/"
              className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition"
            >
              Explore Books
            </Link>
          </div>
        )}

        {/* Wishlist Books */}
        {!error && wishlist.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {wishlist.map((item) => {
              const book = item.book;

              if (!book) return null;

              return (
                <div
                  key={item._id}
                  className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition"
                >

                  {/* Book Image */}
                  <div className="h-56 bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center mb-4">
                    {book.image ? (
                      <img
                        src={book.image}
                        alt={book.title}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <PiBookOpenTextLight className="text-6xl text-gray-300" />
                    )}
                  </div>

                  {/* Book Information */}
                  <h2 className="font-bold text-gray-800 text-lg line-clamp-1 mb-1">
                    {book.title}
                  </h2>

                  <p className="text-sm text-gray-500 mb-2">
                    By {book.author}
                  </p>

                  <div className="text-xs text-gray-500 space-y-1 mb-4">
                    <p>
                      <span className="font-semibold">Genre:</span>{' '}
                      {book.genre}
                    </p>

                    <p>
                      <span className="font-semibold">Publisher:</span>{' '}
                      {book.publisher}
                    </p>

                    <p>
                      <span className="font-semibold">Year:</span>{' '}
                      {book.year}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between border-t border-gray-100 pt-3">

                    <Link
                      to={`/book/${book._id}`}
                      className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                    >
                      View Details →
                    </Link>

                    <button
                      onClick={() => handleRemove(item._id)}
                      title="Remove from Wishlist"
                      className="flex items-center gap-2 text-red-500 hover:text-red-700 transition"
                    >
                      <FaRegTrashAlt />
                      <span className="text-xs">Remove</span>
                    </button>

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>
    </div>
  );
};

export default Wishlist;
