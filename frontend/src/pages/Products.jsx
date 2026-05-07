import { useEffect, useState } from 'react';
import { useSearchParams, useParams } from 'react-router-dom';
import { ArrowUpDown } from 'lucide-react';

import api from '../api/axios.js';
import ProductCard from '../components/products/ProductCard.jsx';
import ProductFilters from '../components/products/ProductFilters.jsx';
import Loader from '../components/common/Loader.jsx';

const DEFAULT_FILTERS = {
  search: '',
  category: '',
  minPrice: '',
  maxPrice: '',
  sort: '',
  page: 1,
};

const SORT_OPTIONS = [
  { value: '', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
];

export default function Products() {
  const { category: categoryParam } = useParams();
  const [params, setParams] = useSearchParams();

  const routeCategory = categoryParam
    ? categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1)
    : '';

  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    category: routeCategory || params.get('category') || '',
    search: params.get('search') || '',
    sort: params.get('sort') || '',
    page: Number(params.get('page')) || 1,
  }));

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const [data, setData] = useState({ items: [], totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // URL → filters (keeps Navbar navigation + back/forward working)
  useEffect(() => {
    const urlCategory = routeCategory || params.get('category') || '';
    const urlSearch = params.get('search') || '';
    const urlSort = params.get('sort') || '';
    const urlPage = Number(params.get('page')) || 1;
    setFilters((prev) =>
      prev.category === urlCategory &&
      prev.search === urlSearch &&
      prev.sort === urlSort &&
      prev.page === urlPage
        ? prev
        : {
            ...prev,
            category: urlCategory,
            search: urlSearch,
            sort: urlSort,
            page: urlPage,
          }
    );
  }, [params, routeCategory]);

  // filters → URL (category lives in the path on category routes, not in query params)
  useEffect(() => {
    const sp = new URLSearchParams();
    if (!categoryParam && filters.category) sp.set('category', filters.category);
    if (filters.search) sp.set('search', filters.search);
    if (filters.sort) sp.set('sort', filters.sort);
    if (filters.page > 1) sp.set('page', String(filters.page));
    setParams(sp, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.category, filters.search, filters.sort, filters.page]);

  // Fetch
  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get('/products', {
          params: {
            search: filters.search || undefined,
            category: filters.category || undefined,
            minPrice: filters.minPrice || undefined,
            maxPrice: filters.maxPrice || undefined,
            sort: filters.sort || undefined,
            page: filters.page,
            limit: 12,
          },
        });
        if (!cancelled) setData(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [filters]);

  const handleSortChange = (e) => {
    setFilters((f) => ({ ...f, sort: e.target.value, page: 1 }));
  };

  return (
    <div className="section py-14">
      <div className="mb-10 flex items-end justify-between flex-wrap gap-3">
        <div>
          <div className="eyebrow mb-3">Shop</div>
          <h1 className="section-title">
            {filters.category ? filters.category : 'All collections'}
          </h1>
          <p className="text-sm text-ink-500 mt-2">
            {data.total} {data.total === 1 ? 'item' : 'items'}
            {filters.search ? ` matching "${filters.search}"` : ''}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
        <ProductFilters value={filters} onChange={handleFiltersChange} />

        <div>
          {/* Grid toolbar — result count + sort */}
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="text-xs text-ink-500">
              {loading
                ? 'Loading…'
                : data.total === 0
                ? 'No results'
                : `Showing ${data.items.length} of ${data.total}`}
            </div>
            <label className="inline-flex items-center gap-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-ink-400" />
              <span className="text-xs text-ink-500 hidden sm:inline">
                Sort by
              </span>
              <select
                value={filters.sort}
                onChange={handleSortChange}
                className="h-9 pl-3 pr-8 rounded-lg border border-ink-200 bg-white text-sm text-ink-800 focus:outline-none focus:border-ink-400 focus:ring-4 focus:ring-ink-900/5 transition-shadow cursor-pointer"
                aria-label="Sort products"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {loading ? (
            <Loader full />
          ) : error ? (
            <div className="text-red-600">{error}</div>
          ) : data.items.length === 0 ? (
            <div className="card p-14 text-center text-ink-500">
              <div className="font-display text-xl text-ink-800 mb-1">
                No matches
              </div>
              <div className="text-sm">Try widening your filters.</div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                {data.items.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
              {data.totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-2">
                  <button
                    className="btn-outline btn-sm"
                    disabled={filters.page <= 1}
                    onClick={() =>
                      setFilters({ ...filters, page: filters.page - 1 })
                    }
                  >
                    Previous
                  </button>
                  <span className="text-xs text-ink-500 px-3">
                    Page {data.page} of {data.totalPages}
                  </span>
                  <button
                    className="btn-outline btn-sm"
                    disabled={filters.page >= data.totalPages}
                    onClick={() =>
                      setFilters({ ...filters, page: filters.page + 1 })
                    }
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
