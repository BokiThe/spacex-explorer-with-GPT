import { Check, X, Clock } from 'lucide-react';

export function StatusBadge({ success }: { success: boolean | null | undefined }) {
  if (success === true) return <span className="badge border-green-600 text-green-400"><Check className="w-3 h-3" /> Success</span>;
  if (success === false) return <span className="badge border-red-600 text-red-400"><X className="w-3 h-3" /> Failure</span>;
  return <span className="badge border-zinc-500 text-zinc-300"><Clock className="w-3 h-3" /> TBD</span>;
}
