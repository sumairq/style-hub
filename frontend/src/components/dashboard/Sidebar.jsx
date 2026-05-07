import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Boxes,
  PlusSquare,
  ShoppingCart,
  Home,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-3 h-10 rounded-lg text-sm tracking-tight transition-all ${
    isActive
      ? 'bg-ink-900 text-white shadow-soft'
      : 'text-ink-600 hover:bg-ink-100 hover:text-ink-900'
  }`;

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const initials = (user?.name || '?').slice(0, 1).toUpperCase();

  return (
    <aside className="hidden md:flex md:w-64 bg-white border-r border-ink-100 flex-col">
      <div className="px-5 h-16 flex items-center border-b border-ink-100">
        <Link
          to="/"
          className="font-display text-2xl leading-none tracking-tightest text-ink-900"
        >
          Style<span className="italic text-accent-500">hub</span>
        </Link>
      </div>

      <div className="px-4 pt-5 pb-2">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-ink-400 px-3 mb-2">
          Workspace
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        <NavLink to="/dashboard" end className={linkClass}>
          <LayoutDashboard className="w-4 h-4" /> Overview
        </NavLink>
        <NavLink to="/dashboard/products" className={linkClass} end>
          <Boxes className="w-4 h-4" /> Products
        </NavLink>
        <NavLink to="/dashboard/products/new" className={linkClass}>
          <PlusSquare className="w-4 h-4" /> Add product
        </NavLink>
        <NavLink to="/dashboard/orders" className={linkClass}>
          <ShoppingCart className="w-4 h-4" /> Orders
        </NavLink>

        <div className="h-px bg-ink-100 my-3 mx-2" />

        <div className="text-[10px] font-semibold uppercase tracking-widest text-ink-400 px-3 mb-2">
          Shortcuts
        </div>

        <NavLink to="/" className={linkClass}>
          <Home className="w-4 h-4" /> View store
        </NavLink>
      </nav>

      <div className="p-3 border-t border-ink-100">
        <div className="flex items-center gap-3 px-2 py-2 rounded-lg">
          <div className="w-9 h-9 rounded-full bg-ink-900 text-white text-sm font-semibold flex items-center justify-center">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-ink-900 truncate">
              {user?.name}
            </div>
            <div className="text-[11px] text-ink-500 truncate">
              {user?.email}
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 rounded-lg hover:bg-ink-100 text-ink-500 hover:text-ink-900 transition-colors"
            title="Log out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
