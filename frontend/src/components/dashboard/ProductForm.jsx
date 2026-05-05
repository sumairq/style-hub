import { useState } from 'react';
import { Upload, X, Sparkles, Image as ImageIcon } from 'lucide-react';

const CATEGORIES = ['Men', 'Women', 'Kids', 'Accessories', 'Shoes'];

// Shared form used by both AddProduct and EditProduct.
export default function ProductForm({
  initial,
  submitting,
  onSubmit,
  submitLabel = 'Save',
}) {
  const [form, setForm] = useState(() => ({
    name: initial?.name || '',
    price: initial?.price ?? '',
    category: initial?.category || 'Women',
    description: initial?.description || '',
    stock: initial?.stock ?? 10,
    featured: !!initial?.featured,
    images: initial?.images || [],
  }));

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleUrlAdd = (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const url = e.target.value.trim();
    if (!url) return;
    setForm((f) => ({ ...f, images: [...f.images, url] }));
    e.target.value = '';
  };

  const handleRemoveImage = (idx) => {
    setForm((f) => ({
      ...f,
      images: f.images.filter((_, i) => i !== idx),
    }));
  };

  // Very light "image upload" — accepts files and converts to base64 data URLs.
  // In a real app this would POST to a storage backend (S3, Cloudinary, etc).
  const handleFiles = (e) => {
    const files = Array.from(e.target.files || []);
    Promise.all(
      files.map(
        (file) =>
          new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          })
      )
    ).then((urls) => {
      setForm((f) => ({ ...f, images: [...f.images, ...urls] }));
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      name: form.name,
      price: Number(form.price),
      category: form.category,
      description: form.description,
      stock: Number(form.stock),
      featured: form.featured,
      images: form.images.filter(Boolean),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto space-y-5"
    >
      {/* Basics */}
      <Section
        title="Basic information"
        description="A great title and description help customers find this piece."
      >
        <div className="grid md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="label">Product name</label>
            <input
              className="input"
              name="name"
              placeholder="e.g. Tailored Wool Overcoat"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="label">Category</label>
            <select
              className="input"
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Visibility</label>
            <label className="flex items-center gap-3 h-10 px-3 rounded-lg border border-ink-200 bg-white cursor-pointer hover:border-ink-300 transition-colors">
              <input
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={handleChange}
                className="rounded border-ink-300"
              />
              <Sparkles className="w-3.5 h-3.5 text-accent-500" />
              <span className="text-sm text-ink-700">
                Feature on homepage
              </span>
            </label>
          </div>
          <div className="md:col-span-2">
            <label className="label">Description</label>
            <textarea
              className="input min-h-[110px]"
              name="description"
              placeholder="Tell the story behind this piece — fabric, fit, craftsmanship…"
              value={form.description}
              onChange={handleChange}
            />
          </div>
        </div>
      </Section>

      {/* Pricing & inventory */}
      <Section
        title="Pricing & inventory"
        description="Set the retail price and track available stock."
      >
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="label">Price (USD)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400 text-sm">
                $
              </span>
              <input
                className="input pl-7"
                name="price"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div>
            <label className="label">Stock on hand</label>
            <input
              className="input"
              name="stock"
              type="number"
              min="0"
              value={form.stock}
              onChange={handleChange}
            />
          </div>
        </div>
      </Section>

      {/* Media */}
      <Section
        title="Media"
        description="Add one or more images. The first image is used as the primary shot."
      >
        {form.images.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
            {form.images.map((src, i) => (
              <div
                key={i}
                className="group relative aspect-[3/4] rounded-lg overflow-hidden bg-ink-100 border border-ink-200"
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-cover"
                />
                {i === 0 && (
                  <span className="absolute top-2 left-2 pill-accent !text-[10px]">
                    Primary
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => handleRemoveImage(i)}
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 backdrop-blur text-ink-800 hover:bg-white hover:text-red-600 flex items-center justify-center shadow-soft opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Remove"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="mb-4 py-10 rounded-lg border-2 border-dashed border-ink-200 text-center">
            <ImageIcon className="w-6 h-6 text-ink-400 mx-auto mb-2" />
            <div className="text-sm text-ink-500">No images yet</div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <label className="btn-outline cursor-pointer flex-shrink-0">
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFiles}
            />
            <Upload className="w-4 h-4" />
            Upload images
          </label>
          <input
            className="input flex-1"
            placeholder="…or paste an image URL and press Enter"
            onKeyDown={handleUrlAdd}
          />
        </div>
        <p className="text-xs text-ink-400 mt-2">
          Uploads are stored as base64 data URLs for demo purposes.
        </p>
      </Section>

      {/* Footer actions */}
      <div className="card p-4 flex items-center justify-end gap-2 sticky bottom-4 z-10">
        <button className="btn-primary" disabled={submitting}>
          {submitting ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}

function Section({ title, description, children }) {
  return (
    <div className="card p-6 md:p-7">
      <div className="mb-5">
        <h3 className="font-medium text-ink-900">{title}</h3>
        {description && (
          <p className="text-sm text-ink-500 mt-1">{description}</p>
        )}
      </div>
      {children}
    </div>
  );
}
