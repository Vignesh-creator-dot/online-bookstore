
import { useEffect, useState } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import {
  FiBookOpen,
  FiUser,
  FiCalendar,
  FiLayers,
  FiBookmark,
  FiHash,
  FiBook,
  FiArrowRight,
} from 'react-icons/fi';
import { Link } from 'react-router-dom';

const BookModal = ({ book, onClose }) => {
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [imageError, setImageError] = useState(false);

  // Fetch average rating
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

  // Close modal using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-5 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
              Your Library
            </p>
            <h2 className="mt-1 text-xl font-bold text-gray-900">
              Book Overview
            </h2>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
          >
            <AiOutlineClose size={21} />
          </button>
        </div>

        {/* Main Content */}
        <div className="p-5 sm:p-7">

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">

            {/* Book Cover */}
            <div className="sm:col-span-4">
              <div className="mx-auto flex aspect-[3/4] max-h-72 w-full max-w-48 items-center justify-center overflow-hidden rounded-xl bg-indigo-50 shadow-lg ring-1 ring-gray-100 sm:mx-0 sm:max-h-none sm:max-w-none">

                {book.image && !imageError ? (
                  <img
                    src={book.image}
                    alt={`${book.title} cover`}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <FiBookOpen className="text-7xl text-indigo-200" />
                )}

              </div>
            </div>

            {/* Book Information */}
            <div className="min-w-0 sm:col-span-8">

              <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600">
                {book.genre || 'Book'}
              </span>

              <h2 className="mt-3 break-words text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">
                {book.title}
              </h2>

              <div className="mt-3 flex items-center gap-2 text-gray-600">
                <FiUser className="shrink-0 text-indigo-500" />
                <span className="text-sm font-medium">
                  {book.author || 'Unknown Author'}
                </span>
              </div>

              {/* Average Rating */}
              <div className="mt-4">
                {totalReviews > 0 ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xl tracking-wider text-yellow-500">
                      {'★'.repeat(Math.round(averageRating))}
                      {'☆'.repeat(5 - Math.round(averageRating))}
                    </span>

                    <span className="font-bold text-gray-800">
                      {averageRating.toFixed(1)}/5
                    </span>

                    <span className="text-xs text-gray-400">
                      ({totalReviews} reviews)
                    </span>
                  </div>
                ) : (
                  <p className="text-sm text-gray-400">
                    No ratings yet
                  </p>
                )}
              </div>

              {/* Book Details */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

                <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                  <FiCalendar className="shrink-0 text-indigo-500" />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Publication Year</p>
                    <p className="break-words text-sm font-semibold text-gray-800">
                      {book.year || 'N/A'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                  <FiBook className="shrink-0 text-indigo-500" />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Total Pages</p>
                    <p className="break-words text-sm font-semibold text-gray-800">
                      {book.pages || 'N/A'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3 sm:col-span-2">
                  <FiBookmark className="shrink-0 text-indigo-500" />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Publisher</p>
                    <p className="break-words text-sm font-semibold text-gray-800">
                      {book.publisher || 'N/A'}
                    </p>
                  </div>
                </div>

              </div>

              {/* Book ID */}
              <div className="mt-4 flex items-start gap-2">
                <FiHash className="mt-0.5 shrink-0 text-gray-400" />
                <p className="break-all text-xs text-gray-400">
                  {book._id}
                </p>
              </div>

            </div>
          </div>

          {/* Footer */}
          <div className="mt-7 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-between">

            <button
              onClick={onClose}
              className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
            >
              Close
            </button>

            <Link
              to={`/book/${book._id}`}
              onClick={onClose}
              className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-100 transition hover:bg-indigo-700"
            >
              View Full Details
              <FiArrowRight />
            </Link>

          </div>

        </div>
      </div>
    </div>
  );
};

export default BookModal;
