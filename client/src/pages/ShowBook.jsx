
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import {
  FiBookOpen,
  FiUser,
  FiCalendar,
  FiLayers,
  FiBook,
  FiBookmark,
  FiHash,
  FiArrowLeft,
  FiInfo,
} from 'react-icons/fi';

import Spinner from '../components/Spinner';
import ReviewSection from '../components/home/ReviewSection';

const DetailItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
      <Icon size={19} />
    </div>
    <div className="min-w-0">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
        {label}
      </p>
      <p className="mt-1 break-words text-sm font-semibold text-gray-800">
        {value || 'Not available'}
      </p>
    </div>
  </div>
);

const ShowBook = () => {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [imageError, setImageError] = useState(false);

  const { id } = useParams();

  useEffect(() => {
    const fetchBook = async () => {
      setLoading(true);
      setError('');
      setImageError(false);

      try {
        const resp = await axios.get(
          `https://online-bookstore-9kw3.onrender.com/api/v1/book/${id}`
        );

        setBook(resp.data.data);
      } catch (err) {
        console.error('Error fetching book:', err);
        setError(
          err.response?.data?.message || 'Unable to fetch book details'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <Spinner />
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
        <FiInfo className="mb-3 text-5xl text-red-400" />
        <h2 className="text-xl font-bold text-gray-800">
          {error || 'Book not found'}
        </h2>
        <Link
          to="/"
          className="mt-5 rounded-lg bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-indigo-600"
          >
            <FiArrowLeft />
            Back to Books
          </Link>

          <div className="mt-4">
            <p className="text-sm text-gray-400">
              Home / Books / <span className="text-indigo-600">Book Details</span>
            </p>
            <h1 className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Book Details
            </h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">

          {/* Book Information */}
          <section className="min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm xl:col-span-7">

            {/* Book Hero */}
            <div className="bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-5 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

                {/* Book Cover */}
                <div className="mx-auto flex h-64 w-44 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-gray-200 sm:mx-0 sm:h-72 sm:w-48">
                  {book.image && !imageError ? (
                    <img
                      src={book.image}
                      alt={`${book.title} cover`}
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-indigo-50 text-indigo-300">
                      <FiBookOpen size={65} />
                      <span className="text-sm font-semibold">
                        Book Cover
                      </span>
                    </div>
                  )}
                </div>

                {/* Book Title */}
                <div className="min-w-0 flex-1 text-center sm:text-left">
                  <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
                    {book.genre || 'Book'}
                  </span>

                  <h2 className="mt-4 break-words text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">
                    {book.title}
                  </h2>

                  <p className="mt-3 flex items-center justify-center gap-2 text-gray-600 sm:justify-start">
                    <FiUser className="text-indigo-500" />
                    <span className="text-sm font-medium">
                      {book.author || 'Unknown Author'}
                    </span>
                  </p>

                  <div className="mt-6 flex flex-wrap justify-center gap-2 sm:justify-start">
                    <span className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-600">
                      <FiCalendar className="mr-1 inline text-indigo-500" />
                      {book.year || 'N/A'}
                    </span>

                    <span className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-600">
                      <FiBook className="mr-1 inline text-indigo-500" />
                      {book.pages || 'N/A'} Pages
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Book Specifications */}
            <div className="p-5 sm:p-8">
              <div className="mb-5">
                <h3 className="text-lg font-bold text-gray-900">
                  About This Book
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Complete information and publication details.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <DetailItem
                  icon={FiUser}
                  label="Author"
                  value={book.author}
                />

                <DetailItem
                  icon={FiLayers}
                  label="Genre"
                  value={book.genre}
                />

                <DetailItem
                  icon={FiCalendar}
                  label="Publication Year"
                  value={book.year}
                />

                <DetailItem
                  icon={FiBook}
                  label="Total Pages"
                  value={book.pages}
                />

                <DetailItem
                  icon={FiBookmark}
                  label="Publisher"
                  value={book.publisher}
                />

                <DetailItem
                  icon={FiCalendar}
                  label="Added On"
                  value={
                    book.create_date
                      ? new Date(book.create_date).toLocaleDateString()
                      : 'N/A'
                  }
                />
              </div>

              {/* Book ID */}
              <div className="mt-5 rounded-xl border border-dashed border-gray-200 p-4">
                <div className="flex items-center gap-2 text-gray-500">
                  <FiHash className="text-indigo-500" />
                  <span className="text-xs font-semibold uppercase tracking-wide">
                    Book Reference ID
                  </span>
                </div>
                <p className="mt-2 break-all text-xs text-gray-600">
                  {book._id}
                </p>
              </div>
            </div>
          </section>

          {/* Reviews Section */}
          <section className="min-w-0 xl:col-span-5">
            <ReviewSection bookId={book._id} />
          </section>

        </div>
      </main>
    </div>
  );
};

export default ShowBook;
