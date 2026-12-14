
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  FiAlertTriangle,
  FiArrowLeft,
  FiTrash2,
  FiX,
  FiBookOpen,
  FiUser,
  FiCalendar,
  FiCheckCircle,
} from 'react-icons/fi';
import Spinner from '../components/Spinner';

const DeleteBook = () => {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const navigate = useNavigate();
  const { id } = useParams();

  // Fetch Book Details
  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          `https://online-bookstore-9kw3.onrender.com/api/v1/book/${id}`
        );

        setBook(response.data.data);
      } catch (err) {
        console.error('Fetch book error:', err);
        setError(
          err.response?.data?.message || 'Unable to load book details'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  // Delete Book
  const handleDeleteBook = async () => {
    try {
      setDeleting(true);
      setError('');

      const response = await axios.delete(
        `https://online-bookstore-9kw3.onrender.com/api/v1/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );

      if (response.data.success) {
        setSuccess('Book deleted successfully!');

        setTimeout(() => {
          navigate('/');
        }, 1200);
      }
    } catch (err) {
      console.error('Delete book error:', err);
      setError(
        err.response?.data?.message || 'Unable to delete book'
      );
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Spinner />
      </div>
    );
  }

  if (!book && !error) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6">

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-indigo-600"
          >
            <FiArrowLeft size={18} />
            Back to Books
          </Link>

          <div className="mt-5">
            <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Delete Book
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Review the book information before deleting it.
            </p>
          </div>

        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto flex max-w-5xl justify-center px-4 py-10 sm:px-6 sm:py-16">

        <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg">

          {/* Warning Header */}
          <div className="flex flex-col items-center border-b border-red-100 bg-red-50/70 px-5 py-8 text-center sm:px-8">

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
              <FiAlertTriangle size={32} />
            </div>

            <h2 className="mt-4 text-xl font-extrabold text-gray-900 sm:text-2xl">
              Are you sure?
            </h2>

            <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-600">
              You are about to permanently delete this book from your bookstore.
              This action cannot be undone.
            </p>

          </div>

          {/* Book Information */}
          {book && (
            <div className="p-5 sm:p-8">

              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-500">
                Book to be deleted
              </h3>

              <div className="flex flex-col gap-5 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:flex-row sm:items-center">

                {/* Book Cover */}
                <div className="flex h-36 w-28 shrink-0 items-center justify-center self-center overflow-hidden rounded-lg bg-white shadow-sm sm:self-auto">
                  {book.image ? (
                    <img
                      src={book.image}
                      alt={`${book.title} cover`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <FiBookOpen className="text-5xl text-gray-300" />
                  )}
                </div>

                {/* Book Details */}
                <div className="min-w-0 flex-1 text-center sm:text-left">

                  <h3 className="break-words text-lg font-bold text-gray-900">
                    {book.title}
                  </h3>

                  <p className="mt-2 flex items-center justify-center gap-2 text-sm text-gray-600 sm:justify-start">
                    <FiUser className="text-indigo-500" />
                    {book.author}
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    Genre: {book.genre || 'N/A'}
                  </p>

                  <p className="mt-2 flex items-center justify-center gap-2 text-sm text-gray-500 sm:justify-start">
                    <FiCalendar className="text-indigo-500" />
                    Published: {book.year || 'N/A'}
                  </p>

                </div>

              </div>

              {/* Book ID */}
              <div className="mt-5 rounded-lg border border-dashed border-gray-200 p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Book Reference ID
                </p>
                <p className="mt-1 break-all text-xs text-gray-600">
                  {book._id}
                </p>
              </div>

              {/* Warning */}
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
                <FiAlertTriangle className="mt-0.5 shrink-0 text-amber-600" size={18} />

                <p className="text-xs leading-relaxed text-amber-800 sm:text-sm">
                  Deleting this book will remove it from your bookstore.
                  Please make sure you have selected the correct book.
                </p>
              </div>

              {/* Error */}
              {error && (
                <div className="mt-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* Success */}
              {success && (
                <div className="mt-5 flex items-center gap-2 rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-green-700">
                  <FiCheckCircle size={18} />
                  {success}
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                >
                  <FiX />
                  Cancel
                </Link>

                <button
                  onClick={handleDeleteBook}
                  disabled={deleting || !!success}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-red-100 transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <FiTrash2 />
                  {deleting ? 'Deleting...' : 'Yes, Delete Book'}
                </button>

              </div>

            </div>
          )}

        </div>

      </main>
    </div>
  );
};

export default DeleteBook;
