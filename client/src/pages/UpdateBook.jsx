
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  FiBookOpen,
  FiUser,
  FiLayers,
  FiCalendar,
  FiBook,
  FiBookmark,
  FiImage,
  FiArrowLeft,
  FiSave,
  FiX,
  FiCheckCircle,
} from 'react-icons/fi';
import Spinner from '../components/Spinner';

const inputClass =
  'w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100';

const UpdateBook = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('');
  const [year, setYear] = useState('');
  const [pages, setPages] = useState('');
  const [publisher, setPublisher] = useState('');
  const [image, setImage] = useState('');

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          `https://online-bookstore-9kw3.onrender.com/api/v1/book/${id}`
        );

        const book = response.data.data;

        setTitle(book.title || '');
        setAuthor(book.author || '');
        setGenre(book.genre || '');
        setYear(book.year || '');
        setPages(book.pages || '');
        setPublisher(book.publisher || '');
        setImage(book.image || '');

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

  const handleUpdateBook = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');

    if (
      !title.trim() ||
      !author.trim() ||
      !genre.trim() ||
      !year ||
      !pages ||
      !publisher.trim()
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    try {
      setUpdating(true);

      const data = {
        title: title.trim(),
        author: author.trim(),
        genre: genre.trim(),
        year: Number(year),
        pages: Number(pages),
        publisher: publisher.trim(),
        image: image.trim(),
      };

      const response = await axios.put(
        `https://online-bookstore-9kw3.onrender.com/api/v1/update/${id}`,
        data,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );

      if (response.data.success) {
        setSuccess('Book updated successfully!');

        setTimeout(() => {
          navigate('/');
        }, 1000);
      }

    } catch (err) {
      console.error('Update book error:', err);
      setError(
        err.response?.data?.message || 'Unable to update book'
      );
    } finally {
      setUpdating(false);
    }
  };

  const FormField = ({ label, icon: Icon, children }) => (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
        <Icon className="text-indigo-500" size={17} />
        {label}
      </label>
      {children}
    </div>
  );

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-indigo-600"
          >
            <FiArrowLeft size={18} />
            Back to Books
          </Link>

          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <FiBookOpen size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
                Update Book
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Edit and manage your book information.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">

          {/* Update Form */}
          <section className="min-w-0 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8 lg:col-span-8">

            <div className="mb-7 border-b border-gray-100 pb-5">
              <h2 className="text-lg font-bold text-gray-900">
                Book Information
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Update the details below and save your changes.
              </p>
            </div>

            <form onSubmit={handleUpdateBook}>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <FormField label="Book Title" icon={FiBookOpen}>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter book title"
                    className={inputClass}
                    required
                  />
                </FormField>

                <FormField label="Author Name" icon={FiUser}>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Enter author name"
                    className={inputClass}
                    required
                  />
                </FormField>

                <FormField label="Genre" icon={FiLayers}>
                  <input
                    type="text"
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                    placeholder="e.g. Fiction, Self Help"
                    className={inputClass}
                    required
                  />
                </FormField>

                <FormField label="Publication Year" icon={FiCalendar}>
                  <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="Enter publication year"
                    className={inputClass}
                    required
                  />
                </FormField>

                <FormField label="Total Pages" icon={FiBook}>
                  <input
                    type="number"
                    min="1"
                    value={pages}
                    onChange={(e) => setPages(e.target.value)}
                    placeholder="Enter total pages"
                    className={inputClass}
                    required
                  />
                </FormField>

                <FormField label="Publisher" icon={FiBookmark}>
                  <input
                    type="text"
                    value={publisher}
                    onChange={(e) => setPublisher(e.target.value)}
                    placeholder="Enter publisher name"
                    className={inputClass}
                    required
                  />
                </FormField>

                <div className="sm:col-span-2">
                  <FormField label="Book Cover Image URL" icon={FiImage}>
                    <input
                      type="url"
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                      placeholder="https://example.com/book-cover.jpg"
                      className={inputClass}
                    />
                  </FormField>
                </div>

              </div>

              {/* Messages */}
              {error && (
                <div className="mt-6 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
                  {error}
                </div>
              )}

              {success && (
                <div className="mt-6 flex items-center gap-2 rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-green-700">
                  <FiCheckCircle size={18} />
                  {success}
                </div>
              )}

              {/* Buttons */}
              <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">

                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                >
                  <FiX />
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={updating}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-100 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <FiSave />
                  {updating ? 'Updating...' : 'Update Book'}
                </button>

              </div>
            </form>
          </section>

          {/* Preview Card */}
          <aside className="min-w-0 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm lg:sticky lg:top-6 lg:col-span-4">

            <h2 className="text-lg font-bold text-gray-900">
              Book Preview
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Preview your updated book information.
            </p>

            <div className="mt-6 flex flex-col items-center rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 p-5">

              <div className="flex h-52 w-36 items-center justify-center overflow-hidden rounded-lg bg-white shadow-lg">
                {image ? (
                  <img
                    src={image}
                    alt="Book cover preview"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ) : (
                  <FiBookOpen className="text-6xl text-indigo-200" />
                )}
              </div>

              <h3 className="mt-5 text-center text-lg font-bold text-gray-900">
                {title || 'Book Title'}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                {author || 'Author Name'}
              </p>

              <span className="mt-3 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-indigo-600 shadow-sm">
                {genre || 'Book Genre'}
              </span>

            </div>

            <div className="mt-5 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Year</span>
                <span className="font-semibold text-gray-800">
                  {year || 'N/A'}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Pages</span>
                <span className="font-semibold text-gray-800">
                  {pages || 'N/A'}
                </span>
              </div>

              <div className="flex justify-between gap-2 text-sm">
                <span className="text-gray-500">Publisher</span>
                <span className="text-right font-semibold text-gray-800">
                  {publisher || 'N/A'}
                </span>
              </div>
            </div>

          </aside>

        </div>
      </main>
    </div>
  );
};

export default UpdateBook;
