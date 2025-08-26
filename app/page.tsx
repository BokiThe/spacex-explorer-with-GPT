'use client';
import { useInfiniteQuery } from '@tanstack/react-query';
import { queryLaunches, Launch } from '@/lib/spacex';
import Filters from '@/components/Filters';
import VirtualList from '@/components/VirtualList';
import SkeletonCard from '@/components/SkeletonCard';
import ErrorState from '@/components/ErrorState';
import EmptyState from '@/components/EmptyState';
import { useSearchParams } from 'next/navigation';

function useParams() {
  const sp = useSearchParams();
  const parseBool = (v: string | null) => v === null ? null : v === 'true' ? true : v === 'false' ? false : null;
  return {
    page: Number(sp.get('page') ?? '1'),
    limit: 20,
    upcoming: parseBool(sp.get('upcoming')),
    success: parseBool(sp.get('success')),
    from: sp.get('from'),
    to: sp.get('to'),
    search: sp.get('search'),
    sort: (sp.get('sort') as any) ?? 'date_desc'
  };
}

export default function HomePage() {
  const params = useParams();
  const q = useInfiniteQuery({
    queryKey: ['launches', params],
    queryFn: ({ pageParam }) => queryLaunches({ ...params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (last) => last.hasNextPage ? last.nextPage : undefined,
    refetchOnWindowFocus: false
  });

  if (q.isPending) {
    return (
      <div className="space-y-4">
        <Filters />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    );
  }

  if (q.isError) return <ErrorState onRetry={() => q.refetch()} />;

  const items: Launch[] = q.data?.pages.flatMap((p: any) => p.docs) ?? [];

  if (items.length === 0) {
    return (
      <div className="space-y-4">
        <Filters />
        <EmptyState hint="Try changing filters or search." />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Filters />
      <VirtualList
        items={items}
        hasMore={!!q.hasNextPage}
        loadMore={() => q.fetchNextPage()}
      />
      {q.isFetchingNextPage && <p className="text-center text-sm text-zinc-400">Loading more…</p>}
    </div>
  );
}
