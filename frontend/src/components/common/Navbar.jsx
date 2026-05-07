import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, LayoutDashboard, LogOut, Menu, X, Search } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';

const navLink = ({ isActive }) =>
  `relative text-sm tracking-tight transition-colors ${
    isActive
      ? 'text-ink-900 after:content-[""] after:absolute after:-bottom-1.5 after:left-0 after:right-0 after:h-px after:bg-ink-900'
      : 'text-ink-600 hover:text-ink-900'
  }`;

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-brand-50/85 backdrop-blur-md border-b border-ink-100">
      <div className="section h-16 flex items-center justify-between">
        <Link
          to="/"
          className="font-display text-[26px] leading-none tracking-tightest text-ink-900"
        >
          Style<span className="italic text-accent-500">hub</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={navLink} end>
            Home
          </NavLink>
          <NavLink to="/products" className={navLink} end>
            Shop
          </NavLink>
          <NavLink to="/products/categories/women" className={navLink}>
            Women
          </NavLink>
          <NavLink to="/products/categories/men" className={navLink}>
            Men
          </NavLink>
          <NavLink to="/products/categories/accessories" className={navLink}>
            Accessories
          </NavLink>
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            className="hidden sm:inline-flex p-2 rounded-lg hover:bg-ink-100 text-ink-700"
            onClick={() => navigate('/products')}
            aria-label="Search"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          {isAdmin && (
            <Link to="/dashboard" className="hidden sm:inline-flex btn-outline btn-sm">
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </Link>
          )}

          <Link
            to="/cart"
            className="relative p-2 rounded-lg hover:bg-ink-100 text-ink-700"
            aria-label="Cart"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-ink-900 text-white text-[10px] rounded-full w-[18px] h-[18px] flex items-center justify-center font-medium">
                {count}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="hidden sm:flex items-center gap-2 ml-1">
              <div className="w-8 h-8 rounded-full bg-ink-900 text-white text-xs font-semibold flex items-center justify-center">
                {user.name.slice(0, 1).toUpperCase()}
              </div>
              <button
                onClick={handleLogout}
                className="btn-ghost btn-sm"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link to="/login" className="hidden sm:inline-flex btn-primary btn-sm ml-1">
              Sign in
            </Link>
          )}

          <button
            className="md:hidden p-2 rounded-lg hover:bg-ink-100"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink-100 bg-brand-50 px-5 py-4 space-y-2">
          <NavLink to="/" className="block py-1 text-sm" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/products" className="block py-1 text-sm" onClick={() => setOpen(false)}>Shop</NavLink>
          <NavLink to="/products/categories/women" className="block py-1 text-sm" onClick={() => setOpen(false)}>Women</NavLink>
          <NavLink to="/products/categories/men" className="block py-1 text-sm" onClick={() => setOpen(false)}>Men</NavLink>
          <NavLink to="/products/categories/accessories" className="block py-1 text-sm" onClick={() => setOpen(false)}>Accessories</NavLink>
          {isAdmin && (
            <NavLink to="/dashboard" className="block py-1 text-sm" onClick={() => setOpen(false)}>
              Dashboard
            </NavLink>
          )}
          {isAuthenticated ? (
            <button onClick={handleLogout} className="block py-1 text-sm text-left w-full">Log out</button>
          ) : (
            <NavLink to="/login" className="block py-1 text-sm" onClick={() => setOpen(false)}>Sign in</NavLink>
          )}
        </div>
      )}
    </header>
  );
}
