'use client';
import { useInfiniteQuery } from '@tanstack/react-query';
import { queryLaunches } from '@/lib/spacex';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function StatsPage() {
  const q = useInfiniteQuery({
    queryKey: ['stats-all'],
    queryFn: ({ pageParam }) => queryLaunches({ page: pageParam, limit: 100, sort: 'date_asc' }),
    initialPageParam: 1,
    getNextPageParam: (last) => last.hasNextPage ? last.nextPage : undefined
  });

  const items = q.data?.pages.flatMap((p: any) => p.docs) ?? [];
  const data = Object.values(items.reduce((acc: any, l: any) => {
    const y = new Date(l.date_utc).getUTCFullYear();
    acc[y] = acc[y] || { year: y, count: 0, success: 0 };
    acc[y].count += 1;
    acc[y].success += l.success ? 1 : 0;
    return acc;
  }, {})).sort((a: any, b: any) => a.year - b.year);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Launches per Year</h1>
      <div className="card p-4 h-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data as any}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" name="Launches" />
            <Bar dataKey="success" name="Successes" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
