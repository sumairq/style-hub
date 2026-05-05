import { Outlet, useLocation, Link } from 'react-router-dom';
import { Search, Bell } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar.jsx';

const meta = [
  { match: /^\/dashboard\/products\/new$/, title: 'Add product', sub: 'Create a new product listing' },
  { match: /^\/dashboard\/products\/.+\/edit$/, title: 'Edit product', sub: 'Update product details' },
  { match: /^\/dashboard\/products$/, title: 'Products', sub: 'Manage inventory and pricing' },
  { match: /^\/dashboard\/orders$/, title: 'Orders', sub: 'Review and fulfill customer orders' },
  { match: /^\/dashboard$/, title: 'Overview', sub: 'A snapshot of your store today' },
];

export default function DashboardLayout() {
  const { pathname } = useLocation();
  const current = meta.find((m) => m.match.test(pathname)) || {
    title: 'Dashboard',
    sub: '',
  };

  const crumbs = [{ label: 'Dashboard', to: '/dashboard' }];
  if (pathname !== '/dashboard') crumbs.push({ label: current.title });

  return (
    <div className="flex min-h-screen bg-ink-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-ink-100 px-6 md:px-10 h-16 flex items-center justify-between">
          <nav className="flex items-center gap-2 text-sm">
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-2">
                {i > 0 && <span className="text-ink-300">/</span>}
                {c.to ? (
                  <Link
                    to={c.to}
                    className="text-ink-500 hover:text-ink-900 transition-colors"
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-ink-900 font-medium">{c.label}</span>
                )}
              </span>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-ink-100 text-ink-500">
              <Search className="w-[18px] h-[18px]" />
            </button>
            <button className="relative p-2 rounded-lg hover:bg-ink-100 text-ink-500">
              <Bell className="w-[18px] h-[18px]" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-accent-500" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          <div className="px-6 md:px-10 py-8">
            <div className="mb-8">
              <h1 className="font-display text-3xl tracking-tightest text-ink-900">
                {current.title}
              </h1>
              {current.sub && (
                <p className="text-sm text-ink-500 mt-1">{current.sub}</p>
              )}
            </div>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
