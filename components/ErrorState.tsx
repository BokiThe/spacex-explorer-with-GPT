export default function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <div role="alert" className="card p-6 text-center">
      <p className="text-lg font-semibold mb-2">Something went wrong.</p>
      <p className="text-sm text-zinc-300 mb-4">Please try again.</p>
      {onRetry && <button className="btn" onClick={onRetry}>Retry</button>}
    </div>
  )
}
