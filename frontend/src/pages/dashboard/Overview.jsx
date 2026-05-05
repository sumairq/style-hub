import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Boxes,
  ShoppingCart,
  Users,
  DollarSign,
  ArrowUpRight,
  PlusCircle,
} from 'lucide-react';

import api from '../../api/axios.js';
import StatCard from '../../components/dashboard/StatCard.jsx';
import Loader from '../../components/common/Loader.jsx';
import Stars from '../../components/products/Stars.jsx';

export default function Overview() {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [
          { data: p },
          { data: o },
          { data: orders },
          { data: products },
        ] = await Promise.all([
          api.get('/products/meta/stats'),
          api.get('/orders/meta/stats'),
          api.get('/orders'),
          api.get('/products', { params: { limit: 50 } }),
        ]);
        if (cancelled) return;
        setStats({ ...p, ...o });
        setRecentOrders(orders.slice(0, 5));
        setTopProducts(
          [...products.items]
            .sort((a, b) => (b.rating || 0) - (a.rating || 0))
            .slice(0, 4)
        );
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <Loader full />;
  if (error) return <div className="text-red-600">{error}</div>;

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div className="card p-6 md:p-8 bg-gradient-to-br from-ink-900 to-ink-800 text-white border-0 overflow-hidden relative">
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-accent-500/20 blur-3xl" />
        <div className="relative">
          <div className="eyebrow text-accent-400 mb-3">Overview</div>
          <h2 className="font-display text-3xl md:text-4xl tracking-tightest max-w-xl">
            Here's what's happening with your store today.
          </h2>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              to="/dashboard/products/new"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-white text-ink-900 text-sm font-medium hover:bg-ink-100 transition-colors"
            >
              <PlusCircle className="w-4 h-4" /> Add product
            </Link>
            <Link
              to="/dashboard/orders"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-white/10 text-white text-sm font-medium hover:bg-white/15 transition-colors border border-white/10"
            >
              View orders <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total revenue" value={`$${(stats.totalRevenue || 0).toFixed(2)}`} icon={DollarSign} tint="bg-emerald-600 text-white" delta="+12.4%" />
        <StatCard label="Total orders" value={stats.totalOrders} icon={ShoppingCart} tint="bg-ink-900 text-white" delta="+3.2%" />
        <StatCard label="Total products" value={stats.totalProducts} icon={Boxes} tint="bg-accent-500 text-white" />
        <StatCard label="Total users" value={stats.totalUsers} icon={Users} tint="bg-sky-600 text-white" />
      </div>

      {/* Two-column: recent orders + top-rated products */}
      <div className="grid lg:grid-cols-[1.35fr_1fr] gap-6">
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-ink-100">
            <div>
              <div className="font-medium text-ink-900">Recent orders</div>
              <div className="text-xs text-ink-500 mt-0.5">Latest 5 orders</div>
            </div>
            <Link
              to="/dashboard/orders"
              className="text-sm text-ink-600 hover:text-ink-900 inline-flex items-center gap-1"
            >
              View all <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <div className="p-8 text-center text-ink-500 text-sm">
              No orders yet.
            </div>
          ) : (
            <table className="table-clean w-full">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => (
                  <tr key={o._id}>
                    <td className="font-mono text-xs">
                      #{o._id.slice(-6).toUpperCase()}
                    </td>
                    <td>
                      <div className="font-medium">{o.user?.name}</div>
                      <div className="text-xs text-ink-500">
                        {o.user?.email}
                      </div>
                    </td>
                    <td className="font-medium">
                      ${o.totalPrice.toFixed(2)}
                    </td>
                    <td>
                      <StatusPill status={o.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-ink-100">
            <div>
              <div className="font-medium text-ink-900">Top-rated products</div>
              <div className="text-xs text-ink-500 mt-0.5">
                By average customer rating
              </div>
            </div>
          </div>
          <ul className="divide-y divide-ink-100">
            {topProducts.map((p) => (
              <li
                key={p._id}
                className="flex items-center gap-3 px-5 py-3.5 hover:bg-ink-50 transition-colors"
              >
                <img
                  src={p.images?.[0]}
                  alt=""
                  className="w-11 h-14 rounded-lg object-cover bg-ink-100 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-ink-900 truncate">
                    {p.name}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Stars value={p.rating || 0} />
                    <span className="text-xs text-ink-500">
                      {p.numReviews || 0} review
                      {p.numReviews === 1 ? '' : 's'}
                    </span>
                  </div>
                </div>
                <div className="text-sm font-medium text-ink-900">
                  ${p.price.toFixed(2)}
                </div>
              </li>
            ))}
            {topProducts.length === 0 && (
              <li className="p-8 text-center text-ink-500 text-sm">
                No products yet.
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

function StatusPill({ status }) {
  const tint = {
    pending: 'bg-amber-100 text-amber-800',
    paid: 'bg-emerald-100 text-emerald-800',
    shipped: 'bg-sky-100 text-sky-800',
    delivered: 'bg-ink-200 text-ink-800',
    cancelled: 'bg-red-100 text-red-800',
  }[status] || 'bg-ink-100 text-ink-700';
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium capitalize ${tint}`}
    >
      {status}
    </span>
  );
}
