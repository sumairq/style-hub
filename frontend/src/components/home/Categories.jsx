import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const cats = [
  {
    name: 'Women',
    image:
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=80',
    count: '64 styles',
  },
  {
    name: 'Men',
    image:
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=80',
    count: '52 styles',
  },
  {
    name: 'Accessories',
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
    count: '28 styles',
  },
  {
    name: 'Shoes',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    count: '34 styles',
  },
];

export default function Categories() {
  return (
    <section className="section py-20">
      <div className="flex items-end justify-between mb-10">
        <div>
          <div className="eyebrow mb-3">Shop by category</div>
          <h2 className="section-title">Dressed for every moment</h2>
        </div>
        <Link
          to="/products"
          className="hidden md:inline-flex items-center gap-1 text-sm text-ink-700 hover:text-ink-900"
        >
          Browse all <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cats.map((c, i) => (
          <Link
            key={c.name}
            to={`/products/categories/${c.name.toLowerCase()}`}
            className="group relative rounded-2xl overflow-hidden aspect-[4/5] block"
          >
            <img
              src={c.image}
              alt={c.name}
              className="w-full h-full object-cover transition-transform duration-[900ms] ease-out-soft group-hover:scale-[1.06]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/75 via-ink-900/10 to-transparent" />
            <div className="absolute top-4 left-4 text-white/80 font-display text-sm">
              0{i + 1}
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="font-display text-xl md:text-2xl tracking-tight">
                {c.name}
              </div>
              <div className="text-xs text-white/70 mt-0.5">{c.count}</div>
            </div>
            <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ArrowUpRight className="w-4 h-4 text-white" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
