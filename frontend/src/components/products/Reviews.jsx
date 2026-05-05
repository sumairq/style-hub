import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import api from '../../api/axios.js';
import { useAuth } from '../../context/AuthContext.jsx';
import Stars from './Stars.jsx';
import Loader from '../common/Loader.jsx';

export default function Reviews({ productId, onRatingChange }) {
  const { isAuthenticated } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${productId}/reviews`);
        if (!cancelled) setReviews(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [productId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) {
      toast.error('Pick a rating first');
      return;
    }
    setSubmitting(true);
    try {
      const { data } = await api.post(`/products/${productId}/reviews`, {
        rating,
        comment,
      });
      setReviews((prev) => {
        const withoutMine = prev.filter((r) => r._id !== data._id);
        return [data, ...withoutMine];
      });
      const next = [data, ...reviews.filter((r) => r._id !== data._id)];
      const avg = next.reduce((s, r) => s + r.rating, 0) / next.length;
      onRatingChange?.({
        rating: Math.round(avg * 10) / 10,
        numReviews: next.length,
      });
      setRating(0);
      setComment('');
      toast.success('Thanks for the review!');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-20 border-t border-ink-100 pt-14">
      <div className="flex items-baseline justify-between mb-8">
        <div>
          <div className="eyebrow mb-2">Community</div>
          <h2 className="section-title">Reviews</h2>
        </div>
        <span className="text-sm text-ink-500">
          {reviews.length} review{reviews.length === 1 ? '' : 's'}
        </span>
      </div>

      <div className="grid lg:grid-cols-[360px_1fr] gap-8">
        {/* Write a review */}
        <div className="card p-6 h-fit lg:sticky lg:top-24">
          <h3 className="font-display text-xl text-ink-900 mb-1">
            Share your experience
          </h3>
          <p className="text-sm text-ink-500 mb-5">
            Help other shoppers by leaving a quick review.
          </p>

          {isAuthenticated ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <div className="label">Your rating</div>
                <Stars value={rating} onChange={setRating} size="lg" />
              </div>
              <div>
                <label className="label">Your review</label>
                <textarea
                  className="input min-h-[110px]"
                  placeholder="What did you like? What could be better?"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  maxLength={1000}
                />
              </div>
              <button className="btn-primary w-full" disabled={submitting}>
                {submitting ? 'Submitting…' : 'Submit review'}
              </button>
            </form>
          ) : (
            <div className="text-sm text-ink-600 rounded-xl bg-ink-50 p-4">
              <a
                href="/login"
                className="underline text-ink-900 font-medium"
              >
                Sign in
              </a>{' '}
              to leave a review.
            </div>
          )}
        </div>

        {/* Review list */}
        <div>
          {loading ? (
            <Loader />
          ) : error ? (
            <div className="text-red-600 text-sm">{error}</div>
          ) : reviews.length === 0 ? (
            <div className="card p-10 text-center text-ink-500 text-sm">
              No reviews yet — be the first to share your thoughts.
            </div>
          ) : (
            <ul className="space-y-3">
              {reviews.map((r) => (
                <li key={r._id} className="card p-5">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-ink-900 text-white text-sm font-medium flex items-center justify-center">
                        {(r.user?.name || '?').slice(0, 1).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-medium text-sm text-ink-900">
                          {r.user?.name || 'Anonymous'}
                        </div>
                        <div className="text-xs text-ink-500">
                          {new Date(r.createdAt).toLocaleDateString(undefined, {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </div>
                      </div>
                    </div>
                    <Stars value={r.rating} size="md" />
                  </div>
                  {r.comment && (
                    <p className="mt-4 text-sm text-ink-700 leading-relaxed">
                      {r.comment}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
