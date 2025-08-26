export default function SkeletonCard() {
  return (
    <div className="card p-4">
      <div className="h-6 w-40 skeleton mb-3" />
      <div className="h-4 w-24 skeleton mb-4" />
      <div className="h-24 skeleton" />
    </div>
  )
}
