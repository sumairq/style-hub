import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import api from '../../api/axios.js';
import ProductCard from '../products/ProductCard.jsx';
import Loader from '../common/Loader.jsx';

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get('/products', {
          params: { featured: true, limit: 8 },
        });
        if (!cancelled) setProducts(data.items);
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

  return (
    <section className="section py-20 border-t border-ink-100">
      <div className="flex items-end justify-between mb-10">
        <div>
          <div className="eyebrow mb-3">Editor's picks</div>
          <h2 className="section-title">Featured this season</h2>
        </div>
        <Link
          to="/products"
          className="hidden md:inline-flex items-center gap-1 text-sm text-ink-700 hover:text-ink-900"
        >
          View all <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {loading && <Loader />}
      {error && <div className="text-red-600 text-sm">{error}</div>}
      {!loading && !error && products.length === 0 && (
        <div className="text-ink-500 text-sm">
          No products yet. Run{' '}
          <code className="bg-ink-100 text-ink-800 px-1.5 py-0.5 rounded text-xs">
            npm run seed
          </code>{' '}
          in the backend to populate sample data.
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </section>
  );
}
