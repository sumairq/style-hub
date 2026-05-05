import { useEffect, useMemo, useState } from 'react';
import { Search, Filter } from 'lucide-react';

import api from '../../api/axios.js';
import Loader from '../../components/common/Loader.jsx';

const STATUS_TINT = {
  pending: 'bg-amber-100 text-amber-800',
  paid: 'bg-emerald-100 text-emerald-800',
  shipped: 'bg-sky-100 text-sky-800',
  delivered: 'bg-ink-200 text-ink-800',
  cancelled: 'bg-red-100 text-red-800',
};

const STATUSES = ['all', 'pending', 'paid', 'shipped', 'delivered', 'cancelled'];

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/orders');
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (status !== 'all' && o.status !== status) return false;
      if (!query) return true;
      const q = query.toLowerCase();
      return (
        o._id.toLowerCase().includes(q) ||
        (o.user?.name || '').toLowerCase().includes(q) ||
        (o.user?.email || '').toLowerCase().includes(q)
      );
    });
  }, [orders, query, status]);

  const revenue = useMemo(
    () =>
      filtered
        .filter((o) => o.status !== 'cancelled')
        .reduce((sum, o) => sum + (o.totalPrice || 0), 0),
    [filtered]
  );

  if (loading) return <Loader />;
  if (error) return <div className="text-red-600">{error}</div>;

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="card p-4 flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[260px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by order ID, customer name or email…"
            className="input pl-9"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-ink-400" />
          <div className="flex items-center gap-1 flex-wrap">
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`px-3 h-8 rounded-full text-xs font-medium capitalize transition-colors border ${
                  status === s
                    ? 'bg-ink-900 text-white border-ink-900'
                    : 'bg-white text-ink-600 border-ink-200 hover:border-ink-300 hover:text-ink-900'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="ml-auto text-sm text-ink-500">
          {filtered.length} of {orders.length} · ${revenue.toFixed(2)}
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <table className="table-clean w-full">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o._id}>
                <td className="font-mono text-xs text-ink-700">
                  #{o._id.slice(-6).toUpperCase()}
                </td>
                <td>
                  <div className="font-medium text-ink-900">
                    {o.user?.name || 'Unknown'}
                  </div>
                  <div className="text-xs text-ink-500">{o.user?.email}</div>
                </td>
                <td className="text-ink-600">
                  {o.products.reduce((sum, p) => sum + p.quantity, 0)} items
                </td>
                <td className="font-medium">${o.totalPrice.toFixed(2)}</td>
                <td>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium capitalize ${
                      STATUS_TINT[o.status] || 'bg-ink-100 text-ink-700'
                    }`}
                  >
                    {o.status}
                  </span>
                </td>
                <td className="text-ink-600">
                  {new Date(o.createdAt).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="p-10 text-center text-ink-500">
                  {query || status !== 'all'
                    ? 'No orders match your filters.'
                    : 'No orders yet.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
