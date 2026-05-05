import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, ChevronLeft, Truck, RotateCcw, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

import api from '../api/axios.js';
import Loader from '../components/common/Loader.jsx';
import Stars from '../components/products/Stars.jsx';
import Reviews from '../components/products/Reviews.jsx';
import { useCart } from '../context/CartContext.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${id}`);
        if (!cancelled) setProduct(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <Loader full />;
  if (error)
    return (
      <div className="max-w-3xl mx-auto p-10 text-center">
        <p className="text-red-600">{error}</p>
        <button className="btn-outline mt-4" onClick={() => navigate(-1)}>
          Go back
        </button>
      </div>
    );
  if (!product) return null;

  const handleAdd = () => {
    addItem(product, qty);
    toast.success(`${qty} × ${product.name} added to cart`);
  };

  return (
    <div className="section py-10 md:py-14">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center text-sm text-ink-500 hover:text-ink-900 mb-8 gap-1 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" /> Back to shop
      </button>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
        {/* Gallery */}
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden bg-ink-100 shadow-soft">
            {product.images?.[activeImage] ? (
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-ink-400">
                No image
              </div>
            )}
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-3 mt-4">
              {product.images.map((src, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-24 rounded-xl overflow-hidden border-2 transition-all ${
                    idx === activeImage
                      ? 'border-ink-900'
                      : 'border-transparent hover:border-ink-300'
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details — sticky on desktop */}
        <div className="md:sticky md:top-24 md:self-start">
          <div className="eyebrow">{product.category}</div>
          <h1 className="font-display text-3xl md:text-5xl tracking-tightest text-ink-900 mt-3 leading-tight">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            {product.numReviews > 0 ? (
              <>
                <Stars value={product.rating || 0} size="md" showValue />
                <span className="text-sm text-ink-500">
                  {product.numReviews} review{product.numReviews === 1 ? '' : 's'}
                </span>
              </>
            ) : (
              <span className="text-sm text-ink-400">No reviews yet</span>
            )}
          </div>

          <div className="font-display text-3xl text-ink-900 mt-6">
            ${product.price.toFixed(2)}
          </div>

          <p className="mt-6 text-ink-600 leading-relaxed max-w-prose">
            {product.description}
          </p>

          <div className="h-px bg-ink-100 my-8" />

          <div className="flex items-center gap-3">
            <div className="flex items-center border border-ink-200 rounded-lg h-12">
              <button
                className="px-3.5 h-full hover:bg-ink-50 rounded-l-lg"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <div className="px-4 text-sm font-medium w-10 text-center">{qty}</div>
              <button
                className="px-3.5 h-full hover:bg-ink-50 rounded-r-lg"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={handleAdd}
              className="btn-primary btn-lg flex-1 md:flex-none md:px-10"
            >
              <ShoppingBag className="w-4 h-4" /> Add to cart
            </button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-2">
            <Perk icon={Truck} label="Free shipping" sub="On orders over $99" />
            <Perk icon={RotateCcw} label="30-day returns" sub="No questions asked" />
            <Perk
              icon={ShieldCheck}
              label="In stock"
              sub={`${product.stock ?? 0} available`}
            />
          </div>
        </div>
      </div>

      <Reviews
        productId={product._id}
        onRatingChange={({ rating, numReviews }) =>
          setProduct((p) => (p ? { ...p, rating, numReviews } : p))
        }
      />
    </div>
  );
}

function Perk({ icon: Icon, label, sub }) {
  return (
    <div className="rounded-xl border border-ink-100 px-3 py-3 text-center">
      <Icon className="w-4 h-4 mx-auto text-ink-700" />
      <div className="text-xs font-medium text-ink-900 mt-1.5">{label}</div>
      <div className="text-[11px] text-ink-500 mt-0.5">{sub}</div>
    </div>
  );
}
