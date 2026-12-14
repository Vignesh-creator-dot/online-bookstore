
import { useEffect, useState } from 'react';

const ReviewSection = ({ bookId }) => {
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('token');

  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        `https://online-bookstore-9kw3.onrender.com/api/v1/reviews/${bookId}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch reviews');
      }

      setReviews(data.reviews || []);
      setAverageRating(data.averageRating || 0);
      setTotalReviews(data.totalReviews || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [bookId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!token) {
      setError('Please login to write a review.');
      return;
    }

    if (!rating || !comment.trim()) {
      setError('Please select stars and write your review.');
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(
        `https://online-bookstore-9kw3.onrender.com/api/v1/reviews/${bookId}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ rating, comment }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit review');
      }

      setMessage('Your review has been submitted!');
      setRating(0);
      setComment('');
      await fetchReviews();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6 shadow-sm">
      {/* Heading */}
      <div className="mb-5 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
            Ratings & Reviews
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            What readers think about this book
          </p>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          Reviews
        </span>
      </div>

      {/* Rating Summary */}
      <div className="mb-6 flex flex-wrap items-center gap-5 rounded-xl border border-yellow-100 bg-yellow-50/70 p-4">
        <div className="text-center">
          <p className="text-4xl font-extrabold text-gray-900">
            {averageRating.toFixed(1)}
            <span className="text-lg font-medium text-gray-500">/5</span>
          </p>
          <p className="mt-1 text-xs text-gray-500">Average Rating</p>
        </div>

        <div className="min-w-0 flex-1">
          <div
            className="text-2xl tracking-widest text-yellow-500"
            aria-label={`${averageRating} out of 5 stars`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star}>
                {star <= Math.round(averageRating) ? '★' : '☆'}
              </span>
            ))}
          </div>
          <p className="mt-1 text-sm font-medium text-gray-600">
            {totalReviews} {totalReviews === 1 ? 'review' : 'reviews'}
          </p>
        </div>
      </div>

      {/* Review Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-7 rounded-xl border border-gray-200 p-4"
      >
        <h3 className="mb-2 font-bold text-gray-800">
          Write Your Review
        </h3>

        <p className="mb-2 text-sm text-gray-500">
          Select your rating
        </p>

        <div className="mb-4 flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              aria-label={`Rate ${star} out of 5 stars`}
              className={`text-3xl transition-transform hover:scale-110 ${
                star <= rating ? 'text-yellow-400' : 'text-gray-300'
              }`}
            >
              ★
            </button>
          ))}
          <span className="ml-2 text-sm font-semibold text-gray-600">
            {rating ? `${rating}/5` : 'Not rated'}
          </span>
        </div>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="What did you think about this book?"
          rows={3}
          maxLength={1000}
          className="w-full resize-y rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <div className="mt-1 mb-3 text-right text-xs text-gray-400">
          {comment.length}/1000
        </div>

        {error && (
          <p className="mb-3 rounded-lg bg-red-50 p-2 text-sm text-red-600">
            {error}
          </p>
        )}

        {message && (
          <p className="mb-3 rounded-lg bg-green-50 p-2 text-sm text-green-700">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Submitting...' : 'Submit Review'}
        </button>

        {!token && (
          <p className="mt-2 text-center text-xs text-gray-500">
            Login to share your experience.
          </p>
        )}
      </form>

      {/* Reviews List */}
      <div>
        <h3 className="mb-4 font-bold text-gray-800">
          Reader Feedback ({totalReviews})
        </h3>

        {loading ? (
          <p className="py-5 text-center text-sm text-gray-500">
            Loading reviews...
          </p>
        ) : reviews.length === 0 ? (
          <div className="rounded-xl bg-gray-50 p-5 text-center">
            <p className="text-3xl">✍️</p>
            <p className="mt-2 font-semibold text-gray-700">
              No reviews yet
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Be the first to share your thoughts!
            </p>
          </div>
        ) : (
          <div className="max-h-[380px] space-y-3 overflow-y-auto pr-1">
            {reviews.map((review) => (
              <div
                key={review._id}
                className="rounded-xl border border-gray-100 bg-gray-50 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-gray-800">
                    {review.user?.name || 'Reader'}
                  </p>
                  <span className="text-xs text-gray-400">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <p className="my-2 tracking-wider text-yellow-500">
                  {'★'.repeat(review.rating)}
                  {'☆'.repeat(5 - review.rating)}
                </p>

                <p className="break-words text-sm leading-relaxed text-gray-600">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ReviewSection;
