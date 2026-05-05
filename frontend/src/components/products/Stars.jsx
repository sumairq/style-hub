import { Star } from 'lucide-react';

// Read-only or interactive star rating.
// Props:
//   value     — current rating (0..5, decimals OK when readOnly)
//   onChange  — if provided, stars become clickable
//   size      — 'sm' | 'md' | 'lg'
//   showValue — render the numeric value next to the stars
export default function Stars({ value = 0, onChange, size = 'sm', showValue = false }) {
  const px = { sm: 'w-3.5 h-3.5', md: 'w-4 h-4', lg: 'w-5 h-5' }[size];
  const interactive = typeof onChange === 'function';
  const rounded = Math.round(value);

  return (
    <div className="inline-flex items-center gap-1">
      <div className="inline-flex">
        {[1, 2, 3, 4, 5].map((n) => {
          const filled = interactive ? n <= value : n <= rounded;
          return (
            <button
              key={n}
              type="button"
              disabled={!interactive}
              onClick={interactive ? () => onChange(n) : undefined}
              className={`${interactive ? 'cursor-pointer' : 'cursor-default'} p-0.5`}
              aria-label={`${n} star${n > 1 ? 's' : ''}`}
            >
              <Star
                className={`${px} ${
                  filled ? 'fill-accent-400 text-accent-400' : 'text-ink-200'
                }`}
              />
            </button>
          );
        })}
      </div>
      {showValue && value > 0 && (
        <span className="text-xs text-ink-600 font-medium">{value.toFixed(1)}</span>
      )}
    </div>
  );
}
