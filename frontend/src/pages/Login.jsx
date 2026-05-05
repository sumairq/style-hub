import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/';

  const [email, setEmail] = useState('admin@stylehub.com');
  const [password, setPassword] = useState('admin123');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const user = await login(email, password);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}`);
      const dest =
        redirectTo === '/' && user.role === 'admin' ? '/dashboard' : redirectTo;
      navigate(dest, { replace: true });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="section py-20">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="eyebrow mb-3">Account</div>
          <h1 className="font-display text-4xl tracking-tightest text-ink-900">
            Welcome back
          </h1>
          <p className="text-ink-500 text-sm mt-2">
            Sign in to continue to StyleHub.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card p-7 space-y-4">
          <div>
            <label className="label">Email</label>
            <input
              type="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="label">Password</label>
            <input
              type="password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button className="btn-primary btn-lg w-full" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>

          <div className="text-[11px] text-ink-500 text-center pt-2 border-t border-ink-100 mt-4">
            Demo admin · <code className="text-ink-700">admin@stylehub.com</code>{' '}
            / <code className="text-ink-700">admin123</code>
          </div>

          <div className="text-sm text-center text-ink-600">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="text-ink-900 font-medium underline underline-offset-2"
            >
              Create one
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
