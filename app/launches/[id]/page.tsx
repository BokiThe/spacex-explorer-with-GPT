'use client';
import { useQuery } from '@tanstack/react-query';
import { getLaunch, getRocket, getLaunchpad } from '@/lib/spacex';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { StatusBadge } from '@/components/StatusBadge';
import ErrorState from '@/components/ErrorState';
import SkeletonCard from '@/components/SkeletonCard';

export default function LaunchDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const q = useQuery({ queryKey: ['launch', id], queryFn: () => getLaunch(id) });
  const rocket = useQuery({
    queryKey: ['rocket', q.data?.rocket],
    queryFn: () => getRocket(q.data!.rocket!),
    enabled: !!q.data?.rocket
  });
  const pad = useQuery({
    queryKey: ['pad', q.data?.launchpad],
    queryFn: () => getLaunchpad(q.data!.launchpad!),
    enabled: !!q.data?.launchpad
  });

  if (q.isPending) return <SkeletonCard />;
  if (q.isError) return <ErrorState onRetry={() => q.refetch()} />;
  const launch = q.data!;
  const date = new Date(launch.date_utc).toLocaleString();
  const images = launch.links?.flickr?.original ?? [];

  return (
    <article className="space-y-4">
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-bold">{launch.name}</h1>
        <div className="flex items-center gap-3">
          <StatusBadge success={launch.success} />
          <time className="text-sm text-zinc-300" dateTime={launch.date_utc}>{date}</time>
        </div>
      </header>

      {launch.details && <p className="text-zinc-200">{launch.details}</p>}

      <section className="grid md:grid-cols-2 gap-4">
        <div className="card p-4">
          <h2 className="font-semibold mb-2">Rocket</h2>
          {rocket.isPending && <div className="h-16 skeleton" />}
          {rocket.data && (
            <div className="text-sm space-y-1">
              <p className="font-medium">{rocket.data.name}</p>
              <p>Success rate: {rocket.data.success_rate_pct ?? '–'}%</p>
              <p>First flight: {rocket.data.first_flight}</p>
            </div>
          )}
        </div>

        <div className="card p-4">
          <h2 className="font-semibold mb-2">Launchpad</h2>
          {pad.isPending && <div className="h-16 skeleton" />}
          {pad.data && (
            <div className="text-sm space-y-1">
              <p className="font-medium">{pad.data.name}</p>
              <p>{pad.data.locality}, {pad.data.region}</p>
            </div>
          )}
        </div>
      </section>

      {images.length > 0 && (
        <section>
          <h2 className="font-semibold mb-2">Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {images.map((src, i) => (
              <a href={src} key={i} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`Flickr image ${i+1}`} className="w-full h-48 object-cover" />
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="flex gap-2">
        {launch.links?.article && <a className="btn" href={launch.links.article} target="_blank" rel="noreferrer">Article</a>}
        {launch.links?.wikipedia && <a className="btn" href={launch.links.wikipedia} target="_blank" rel="noreferrer">Wikipedia</a>}
        {launch.links?.webcast && <a className="btn" href={launch.links.webcast} target="_blank" rel="noreferrer">Webcast</a>}
        <Link className="btn" href="/">Back</Link>
      </section>
    </article>
  );
}
