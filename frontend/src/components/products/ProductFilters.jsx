import { useEffect, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

const CATEGORIES = ['All', 'Men', 'Women', 'Kids', 'Accessories', 'Shoes'];

// Controlled filter bar. `value` is the full filter state, `onChange` receives the updated state.
export default function ProductFilters({ value, onChange }) {
  const [search, setSearch] = useState(value.search || '');

  // Keep the local input in sync when parent clears/changes search externally
  // (e.g. when a Navbar link navigates to a different category and strips ?search).
  useEffect(() => {
    setSearch(value.search || '');
  }, [value.search]);

  // Debounce search input so we don't fire a request on every keystroke.
  useEffect(() => {
    const t = setTimeout(() => {
      if (search !== value.search) onChange({ ...value, search, page: 1 });
    }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  return (
    <aside className="card p-5 space-y-6 h-fit sticky top-24">
      <div className="flex items-center gap-2 text-ink-700">
        <SlidersHorizontal className="w-4 h-4" />
        <span className="text-sm font-medium tracking-tight">Filters</span>
      </div>

      <div>
        <label className="label">Search</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
          <input
            className="input pl-9"
            placeholder="Search products…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="label">Category</label>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => {
            const active = (value.category || 'All') === c;
            return (
              <button
                key={c}
                onClick={() =>
                  onChange({ ...value, category: c === 'All' ? '' : c, page: 1 })
                }
                className={`px-3 py-1.5 rounded-full text-xs tracking-tight border transition-all ${
                  active
                    ? 'bg-ink-900 text-white border-ink-900'
                    : 'bg-white text-ink-700 border-ink-200 hover:border-ink-400'
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="label">Price range</label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            className="input"
            value={value.minPrice || ''}
            onChange={(e) =>
              onChange({ ...value, minPrice: e.target.value, page: 1 })
            }
          />
          <span className="text-ink-400">–</span>
          <input
            type="number"
            placeholder="Max"
            className="input"
            value={value.maxPrice || ''}
            onChange={(e) =>
              onChange({ ...value, maxPrice: e.target.value, page: 1 })
            }
          />
        </div>
      </div>

      <button
        className="btn-ghost w-full text-xs"
        onClick={() => {
          setSearch('');
          onChange({
            search: '',
            category: '',
            minPrice: '',
            maxPrice: '',
            page: 1,
          });
        }}
      >
        Clear all filters
      </button>
    </aside>
  );
}
