export default function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="font-display text-2xl text-white mb-3">StyleHub</div>
          <p className="text-sm text-brand-200">
            Thoughtfully designed clothing and accessories for modern life.
          </p>
        </div>
        <div>
          <div className="font-semibold text-white mb-2">Shop</div>
          <ul className="space-y-1 text-sm text-brand-200">
            <li>Women</li>
            <li>Men</li>
            <li>Kids</li>
            <li>Accessories</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-white mb-2">Help</div>
          <ul className="space-y-1 text-sm text-brand-200">
            <li>Shipping</li>
            <li>Returns</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-white mb-2">Stay in touch</div>
          <p className="text-sm text-brand-200 mb-2">
            Drop your email for new arrivals.
          </p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="you@example.com"
              className="input flex-1 text-brand-900"
            />
            <button className="btn-primary">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="border-t border-brand-800 py-4 text-center text-xs text-brand-300">
        &copy; {new Date().getFullYear()} StyleHub Inc
      </div>
    </footer>
  );
}
