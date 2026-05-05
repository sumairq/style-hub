import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';

import { useCart } from '../../context/CartContext.jsx';
import Stars from './Stars.jsx';

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  const handleAdd = (e) => {
    e.preventDefault();
    addItem(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <Link
      to={`/products/${product._id}`}
      className="group block"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-100">
        {product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-[900ms] ease-out-soft group-hover:scale-[1.05]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ink-400">
            No image
          </div>
        )}

        {product.featured && (
          <span className="absolute top-3 left-3 pill bg-white/95 backdrop-blur text-ink-900 border border-ink-100 shadow-soft">
            Featured
          </span>
        )}

        {/* Hover add-to-cart */}
        <button
          onClick={handleAdd}
          className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-ink-900 text-white flex items-center justify-center shadow-elevated opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out-soft hover:bg-ink-800"
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingBag className="w-4 h-4" />
        </button>
      </div>

      <div className="pt-3.5 px-0.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[11px] uppercase tracking-widest text-ink-500">
              {product.category}
            </div>
            <div className="font-medium text-ink-900 mt-0.5 line-clamp-1">
              {product.name}
            </div>
          </div>
          <div className="font-medium text-ink-900 whitespace-nowrap">
            ${product.price.toFixed(2)}
          </div>
        </div>
        <div className="mt-1.5">
          {product.numReviews > 0 ? (
            <div className="flex items-center gap-1.5">
              <Stars value={product.rating || 0} />
              <span className="text-xs text-ink-500">
                {(product.rating || 0).toFixed(1)} · {product.numReviews} review
                {product.numReviews === 1 ? '' : 's'}
              </span>
            </div>
          ) : (
            <div className="text-xs text-ink-400">No reviews yet</div>
          )}
        </div>
      </div>
    </Link>
  );
}
