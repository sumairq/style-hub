import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-5 py-32 text-center">
      <div className="font-display text-7xl tracking-tightest text-ink-900">
        404
      </div>
      <p className="text-ink-500 mt-3">We couldn't find that page.</p>
      <Link to="/" className="btn-primary mt-8 inline-flex">
        <ArrowLeft className="w-4 h-4" /> Back home
      </Link>
    </div>
  );
}
