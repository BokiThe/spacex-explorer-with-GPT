export default function EmptyState({ title = 'No results', hint }: { title?: string; hint?: string; }) {
  return (
    <div className="card p-6 text-center">
      <p className="text-lg font-semibold mb-2">{title}</p>
      {hint && <p className="text-sm text-zinc-300">{hint}</p>}
    </div>
  )
}
