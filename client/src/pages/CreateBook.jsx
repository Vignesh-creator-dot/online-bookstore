
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import BackButton from '../components/BackButton';

const CreateBook = () => {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');
  const [pages, setPages] = useState('');
  const [publisher, setPublisher] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const bookData = {
        title: title.trim(),
        genre: genre.trim(),
        author: author.trim(),
        year: year ? Number(year) : undefined,
        pages: pages ? Number(pages) : undefined,
        publisher: publisher.trim(),
      };

      await axios.post(
        'https://online-bookstore-9kw3.onrender.com/api/v1/create',
        bookData
      );

      enqueueSnackbar('Book created successfully!', {
        variant: 'success',
      });

      navigate('/');
    } catch (error) {
      console.error('Error creating book:', error);

      enqueueSnackbar(
        error.response?.data?.message || 'Error creating book',
        { variant: 'error' }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <BackButton />

      <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-md">
        <h1 className="text-3xl font-semibold text-center mb-6">
          Create a New Book
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label htmlFor="title" className="block text-gray-600 font-semibold mb-1">
              Title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-300 outline-none"
              required
            />
          </div>

          <div>
            <label htmlFor="author" className="block text-gray-600 font-semibold mb-1">
              Author
            </label>
            <input
              type="text"
              id="author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-300 outline-none"
              required
            />
          </div>

          <div>
            <label htmlFor="genre" className="block text-gray-600 font-semibold mb-1">
              Genre
            </label>
            <input
              type="text"
              id="genre"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-300 outline-none"
              required
            />
          </div>

          <div>
            <label htmlFor="year" className="block text-gray-600 font-semibold mb-1">
              Publish Year
            </label>
            <input
              type="number"
              id="year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-300 outline-none"
              min="1"
              required
            />
          </div>

          <div>
            <label htmlFor="pages" className="block text-gray-600 font-semibold mb-1">
              Pages
            </label>
            <input
              type="number"
              id="pages"
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-300 outline-none"
              min="1"
              required
            />
          </div>

          <div>
            <label htmlFor="publisher" className="block text-gray-600 font-semibold mb-1">
              Publisher
            </label>
            <input
              type="text"
              id="publisher"
              value={publisher}
              onChange={(e) => setPublisher(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-300 outline-none"
              required
            />
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-500 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-600 disabled:bg-gray-400"
            >
              {loading ? 'Creating...' : 'Create Book'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CreateBook;
