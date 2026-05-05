import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink-100">
      <div className="section py-20 md:py-28 grid md:grid-cols-12 gap-10 md:gap-16 items-center">
        <div className="md:col-span-6">
          <div className="eyebrow mb-5">Spring Collection · 2026</div>
          <h1 className="font-display text-5xl md:text-7xl leading-[1.02] tracking-tightest text-ink-900">
            Designed with
            <br />
            <span className="italic text-accent-500">intention.</span>
          </h1>
          <p className="mt-6 text-base md:text-lg text-ink-600 max-w-md leading-relaxed">
            Timeless silhouettes in premium fabrics — made in small runs, so every
            piece feels considered.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/products" className="btn-primary btn-lg">
              Shop the collection <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/products?category=Women" className="btn-outline btn-lg">
              New arrivals
            </Link>
          </div>

          <div className="mt-14 flex items-center gap-10 text-sm text-ink-500">
            <div>
              <div className="font-display text-2xl text-ink-900">1,200+</div>
              <div className="text-xs tracking-wide uppercase">Happy customers</div>
            </div>
            <div className="h-10 w-px bg-ink-200" />
            <div>
              <div className="font-display text-2xl text-ink-900">4.8 / 5</div>
              <div className="text-xs tracking-wide uppercase">Avg. rating</div>
            </div>
          </div>
        </div>

        <div className="md:col-span-6 relative">
          <div className="relative rounded-2xl overflow-hidden shadow-elevated">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80"
              alt="Featured style"
              className="w-full h-[520px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/30 via-transparent to-transparent" />
          </div>

          <div className="hidden md:flex absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 pr-5 shadow-elevated items-center gap-3 border border-ink-100">
            <div className="w-10 h-10 rounded-full bg-accent-500 flex items-center justify-center text-white">
              ✦
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-widest text-ink-500">This week</div>
              <div className="font-medium text-sm text-ink-900">Free shipping over $99</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
