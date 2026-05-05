import { Loader2 } from 'lucide-react';

export default function Loader({ label = 'Loading…', full = false }) {
  return (
    <div
      className={`flex items-center justify-center gap-2 text-ink-500 ${
        full ? 'min-h-[40vh]' : 'py-10'
      }`}
    >
      <Loader2 className="w-4 h-4 animate-spin" />
      <span className="text-sm tracking-tight">{label}</span>
    </div>
  );
}
