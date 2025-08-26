'use client';
import { useFavorites } from '@/lib/favorites';
import { useQueries } from '@tanstack/react-query';
import { getLaunch } from '@/lib/spacex';
import LaunchCard from '@/components/LaunchCard';
import EmptyState from '@/components/EmptyState';

export default function FavoritesPage() {
  const fav = useFavorites();
  const queries = useQueries({
    queries: fav.ids.map(id => ({
      queryKey: ['launch', id],
      queryFn: () => getLaunch(id),
      staleTime: 60_000
    }))
  });

  const ready = queries.filter(q => q.data).map(q => q.data!);

  if (fav.ids.length === 0) return <EmptyState title="No favorites yet" hint="Save launches to see them here." />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {ready.map(l => <LaunchCard key={l.id} launch={l} />)}
    </div>
  );
}
