import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setSubmitting(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success('Account created');
      navigate('/', { replace: true });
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
            Create your account
          </h1>
          <p className="text-ink-500 text-sm mt-2">
            It only takes a minute.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card p-7 space-y-4">
          <div>
            <label className="label">Full name</label>
            <input
              name="name"
              className="input"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="label">Password</label>
            <input
              name="password"
              type="password"
              className="input"
              value={form.password}
              onChange={handleChange}
              minLength={6}
              required
            />
            <div className="text-[11px] text-ink-500 mt-1.5">
              At least 6 characters.
            </div>
          </div>
          <button className="btn-primary btn-lg w-full" disabled={submitting}>
            {submitting ? 'Creating…' : 'Create account'}
          </button>
          <div className="text-sm text-center text-ink-600 pt-2 border-t border-ink-100 mt-3">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-ink-900 font-medium underline underline-offset-2"
            >
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
