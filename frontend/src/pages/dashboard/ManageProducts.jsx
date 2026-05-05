import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Trash2, Plus, Search } from 'lucide-react';
import toast from 'react-hot-toast';

import api from '../../api/axios.js';
import Loader from '../../components/common/Loader.jsx';
import Stars from '../../components/products/Stars.jsx';

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [query, setQuery] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/products', { params: { limit: 50 } });
      setProducts(data.items);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this product? This cannot be undone.')) return;
    setDeletingId(id);
    try {
      await api.delete(`/products/${id}`);
      setProducts((ps) => ps.filter((p) => p._id !== id));
      toast.success('Product deleted');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = useMemo(() => {
    if (!query) return products;
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [products, query]);

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="card p-4 flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products by name or category…"
            className="input pl-9"
          />
        </div>
        <div className="text-sm text-ink-500">
          {filtered.length} of {products.length}
        </div>
        <Link to="/dashboard/products/new" className="btn-primary">
          <Plus className="w-4 h-4" /> Add product
        </Link>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : (
        <div className="card overflow-hidden">
          <table className="table-clean w-full">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Rating</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <img
                        src={p.images?.[0]}
                        alt=""
                        className="w-10 h-12 rounded-lg object-cover bg-ink-100"
                      />
                      <div className="min-w-0">
                        <div className="font-medium text-ink-900 truncate max-w-[260px]">
                          {p.name}
                        </div>
                        {p.featured && (
                          <span className="pill-accent mt-1">Featured</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="text-ink-600">{p.category}</td>
                  <td className="font-medium">${p.price.toFixed(2)}</td>
                  <td>
                    <StockPill stock={p.stock} />
                  </td>
                  <td>
                    {p.numReviews > 0 ? (
                      <div className="flex items-center gap-2">
                        <Stars value={p.rating || 0} />
                        <span className="text-xs text-ink-600">
                          {(p.rating || 0).toFixed(1)}{' '}
                          <span className="text-ink-400">
                            ({p.numReviews})
                          </span>
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-ink-400">No reviews</span>
                    )}
                  </td>
                  <td className="text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        to={`/dashboard/products/${p._id}/edit`}
                        className="btn-outline btn-sm !h-8 !w-8 !p-0"
                        aria-label="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(p._id)}
                        disabled={deletingId === p._id}
                        className="btn-sm h-8 w-8 p-0 rounded-lg border border-ink-200 text-red-600 hover:border-red-300 hover:bg-red-50 inline-flex items-center justify-center transition-colors"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-10 text-center text-ink-500">
                    {query
                      ? `No products match "${query}".`
                      : 'No products yet — add your first.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function StockPill({ stock }) {
  if (stock === 0)
    return <span className="pill bg-red-100 text-red-700">Out of stock</span>;
  if (stock <= 5)
    return (
      <span className="pill bg-amber-100 text-amber-800">Low · {stock}</span>
    );
  return (
    <span className="pill bg-emerald-50 text-emerald-700">In stock · {stock}</span>
  );
}
