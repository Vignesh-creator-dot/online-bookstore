
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

import Spinner from '../components/Spinner';
import Navbar from '../components/home/Navbar';

import { MdOutlineAddBox, MdSearch } from 'react-icons/md';
import { BsGrid3X3Gap, BsListUl } from 'react-icons/bs';
import { PiBookOpenTextLight } from 'react-icons/pi';

import BooksCard from '../components/home/BooksCard';
import BooksTable from '../components/home/BooksTable';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showType, setShowType] = useState('card');
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 16;

  // Fetch Books
  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError('');

      try {
        const res = await axios.get(
          'https://online-bookstore-9kw3.onrender.com/api/v1/allbooks'
        );

        setBooks(res.data.data || []);
      } catch (error) {
        console.error('Error fetching books:', error);

        setError(
          error.response?.data?.message ||
          'Unable to fetch books. Please check your backend server.'
        );

        setBooks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedGenre, sortBy]);

  // Dynamic Genre List
  const genres = [
    'All',
    ...new Set(
      books.map((book) => book.genre).filter(Boolean)
    )
  ];

  // Search and Genre Filtering
  const filteredBooks = books.filter((book) => {
    const query = search.toLowerCase().trim();

    const matchesSearch =
      book.title?.toLowerCase().includes(query) ||
      book.author?.toLowerCase().includes(query) ||
      book.genre?.toLowerCase().includes(query) ||
      book.publisher?.toLowerCase().includes(query);

    const matchesGenre =
      selectedGenre === 'All' ||
      book.genre === selectedGenre;

    return matchesSearch && matchesGenre;
  });

  // Sort Books
  const sortedBooks = [...filteredBooks].sort((a, b) => {
    switch (sortBy) {
      case 'title-asc':
        return (a.title || '').localeCompare(a.title || '');

      case 'title-desc':
        return (b.title || '').localeCompare(a.title || '');

      case 'year-new':
        return Number(b.year || 0) - Number(a.year || 0);

      case 'year-old':
        return Number(a.year || 0) - Number(b.year || 0);

      default:
        return 0;
    }
  });

  // Pagination Calculations
  const totalBooks = sortedBooks.length;
  const totalPages = Math.ceil(totalBooks / booksPerPage);

  const startIndex = (currentPage - 1) * booksPerPage;
  const endIndex = Math.min(startIndex + booksPerPage, totalBooks);

  const paginatedBooks = sortedBooks.slice(startIndex, endIndex);

  // Change Page
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);

      document.getElementById('book-collection')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Clear All Filters
  const clearFilters = () => {
    setSearch('');
    setSelectedGenre('All');
    setSortBy('default');
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50">

      <Navbar />

      <main className="max-w-7xl mx-auto px-5 py-8">

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-indigo-700 to-blue-600 rounded-2xl px-7 py-10 md:px-12 md:py-14 text-white shadow-md mb-10">

          <div className="max-w-2xl">
            <p className="text-indigo-100 uppercase tracking-widest text-sm font-semibold mb-3">
              Welcome to BookStore
            </p>

            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
              Discover Your Next
              <span className="block text-indigo-200">
                Favourite Book
              </span>
            </h1>

            <p className="text-indigo-100 text-base md:text-lg leading-relaxed mb-6">
              Explore your collection, discover amazing stories
              and keep all your favourite books in one place.
            </p>

            <a
              href="#book-collection"
              className="inline-block bg-white text-indigo-700 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition"
            >
              Explore Books
            </a>
          </div>
        </section>

       
        {/* Books Section */}
        <section id="book-collection">

          {/* Section Heading */}
          <div className="flex flex-col gap-5 mb-6">

            <div>
              <p className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">
                Your Library
              </p>

              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">
                Explore Books
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Explore {totalBooks} books from your collection
              </p>
            </div>

            {/* Search, Genre, Sort and View Controls */}
            <div className="flex flex-col xl:flex-row xl:justify-between gap-4">

              <div className="flex flex-col sm:flex-row flex-wrap gap-3">

                {/* Search */}
                <div className="relative">
                  <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-2xl" />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search books, authors..."
                    className="w-full sm:w-64 pl-11 pr-4 py-2.5 border border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  />
                </div>

                {/* Genre Filter */}
                <select
                  value={selectedGenre}
                  onChange={(e) => setSelectedGenre(e.target.value)}
                  className="w-full sm:w-44 px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {genres.map((genre) => (
                    <option key={genre} value={genre}>
                      {genre === 'All' ? 'All Genres' : genre}
                    </option>
                  ))}
                </select>

                {/* Sorting */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full sm:w-48 px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="default">Sort By</option>
                  <option value="title-asc">Title: A - Z</option>
                  <option value="title-desc">Title: Z - A</option>
                  <option value="year-new">Newest First</option>
                  <option value="year-old">Oldest First</option>
                </select>

                {/* Clear Filters */}
                {(search || selectedGenre !== 'All' || sortBy !== 'default') && (
                  <button
                    onClick={clearFilters}
                    className="text-indigo-600 hover:text-indigo-800 font-medium px-2"
                  >
                    Clear Filters
                  </button>
                )}

              </div>

              {/* Card / Table Toggle */}
              <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg p-1 shadow-sm self-start">

                <button
                  onClick={() => setShowType('card')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium transition ${
                    showType === 'card'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <BsGrid3X3Gap />
                  Cards
                </button>

                <button
                  onClick={() => setShowType('table')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium transition ${
                    showType === 'table'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <BsListUl />
                  Table
                </button>

              </div>
            </div>
          </div>

          {/* Books Content */}
          {loading ? (
            <div className="py-16">
              <Spinner />
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
              <p className="text-red-600 font-medium">{error}</p>
            </div>
          ) : sortedBooks.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-2xl py-16 px-5 text-center shadow-sm">

              <PiBookOpenTextLight className="text-6xl text-gray-300 mx-auto mb-4" />

              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {books.length === 0
                  ? 'Your library is empty'
                  : 'No matching books found'}
              </h3>

              <p className="text-gray-500 mb-5">
                {books.length === 0
                  ? 'Start building your collection by adding your first book.'
                  : 'Try another search or select different filters.'}
              </p>

              {books.length === 0 ? (
                <Link
                  to="/create"
                  className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-semibold transition"
                >
                  <MdOutlineAddBox className="text-xl" />
                  Add Your First Book
                </Link>
              ) : (
                <button
                  onClick={clearFilters}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-semibold transition"
                >
                  Clear Filters
                </button>
              )}

            </div>
          ) : (
            <>
              {/* Showing Books Count */}
              <p className="text-sm text-gray-500 mb-4">
                Showing {startIndex + 1}–{endIndex} of {totalBooks} books
              </p>

              {/* Cards / Table */}
              {showType === 'card' ? (
                <BooksCard books={paginatedBooks} />
              ) : (
                <BooksTable books={paginatedBooks} />
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex flex-wrap justify-center items-center gap-2 mt-10">

                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium hover:bg-indigo-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    Previous
                  </button>

                  {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`w-10 h-10 rounded-lg font-semibold transition ${
                        currentPage === page
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'bg-white border border-gray-300 text-gray-700 hover:bg-indigo-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium hover:bg-indigo-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    Next
                  </button>

                </div>
              )}
            </>
          )}

        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-5 py-5 text-center">
          <p className="text-sm text-gray-500">
            © 2026 BookStore. Made with ❤️ for book lovers.
          </p>
        </div>
      </footer>

    </div>
  );
};

export default Home;
