import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useState } from 'react';

import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../api/axios.js';

export default function Cart() {
  const { items, updateQty, removeItem, subtotal, clear } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);

  const shipping = subtotal >= 99 || subtotal === 0 ? 0 : 8;
  const total = subtotal + shipping;

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      toast('Please sign in to place an order');
      navigate('/login', { state: { from: { pathname: '/cart' } } });
      return;
    }
    setPlacing(true);
    try {
      await api.post('/orders', {
        items: items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
        })),
      });
      toast.success('Order placed!');
      clear();
      navigate('/');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setPlacing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-5 py-24 text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-ink-100 flex items-center justify-center">
          <ShoppingBag className="w-6 h-6 text-ink-500" />
        </div>
        <h1 className="font-display text-3xl text-ink-900 mt-6 tracking-tightest">
          Your cart is empty
        </h1>
        <p className="text-ink-500 mt-2">Let's find something you'll love.</p>
        <Link to="/products" className="btn-primary mt-6 inline-flex">
          Start shopping <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="section py-14">
      <div className="mb-10">
        <div className="eyebrow mb-2">Checkout</div>
        <h1 className="section-title">Your cart</h1>
      </div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-8">
        <div className="card divide-y divide-ink-100">
          {items.map((i) => (
            <div key={i.productId} className="flex items-center gap-5 p-5">
              <img
                src={i.image}
                alt={i.name}
                className="w-20 h-24 object-cover rounded-xl bg-ink-100"
              />
              <div className="flex-1 min-w-0">
                <div className="font-medium text-ink-900 line-clamp-1">
                  {i.name}
                </div>
                <div className="text-sm text-ink-500 mt-0.5">
                  ${i.price.toFixed(2)}
                </div>
                <div className="flex items-center mt-3 border border-ink-200 rounded-lg w-fit">
                  <button
                    className="p-1.5 px-2.5 hover:bg-ink-50 rounded-l-lg"
                    onClick={() => updateQty(i.productId, i.quantity - 1)}
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <div className="px-3 text-sm w-8 text-center">{i.quantity}</div>
                  <button
                    className="p-1.5 px-2.5 hover:bg-ink-50 rounded-r-lg"
                    onClick={() => updateQty(i.productId, i.quantity + 1)}
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-ink-900">
                  ${(i.price * i.quantity).toFixed(2)}
                </div>
                <button
                  onClick={() => removeItem(i.productId)}
                  className="text-ink-400 hover:text-red-600 mt-3 transition-colors"
                  aria-label="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="card p-6 h-fit lg:sticky lg:top-24">
          <h2 className="font-display text-xl text-ink-900 mb-1">
            Order summary
          </h2>
          <p className="text-sm text-ink-500 mb-5">
            Review before placing your order.
          </p>

          <div className="space-y-3 text-sm">
            <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
            <Row
              label="Shipping"
              value={shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
            />
            <div className="border-t border-ink-100 pt-3 mt-3 flex justify-between font-medium text-base">
              <span className="text-ink-900">Total</span>
              <span className="text-ink-900">${total.toFixed(2)}</span>
            </div>
          </div>

          {shipping > 0 && (
            <div className="text-xs text-ink-500 mt-3">
              Add ${(99 - subtotal).toFixed(2)} more for free shipping.
            </div>
          )}

          <button
            className="btn-primary btn-lg w-full mt-6"
            onClick={handleCheckout}
            disabled={placing}
          >
            {placing ? 'Placing order…' : 'Checkout'}{' '}
            {!placing && <ArrowRight className="w-4 h-4" />}
          </button>
          <button
            onClick={clear}
            className="btn-ghost btn-sm w-full mt-2 text-ink-500"
          >
            Clear cart
          </button>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between text-ink-600">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
