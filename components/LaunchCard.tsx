'use client';
import Link from 'next/link';
import { Launch } from '@/lib/spacex';
import { Calendar, Heart } from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import { useFavorites } from '@/lib/favorites';

export default function LaunchCard({ launch }: { launch: Launch }) {
  const fav = useFavorites();
  const isFav = fav.has(launch.id);
  const date = new Date(launch.date_utc).toLocaleString();

  return (
    <article className="card p-4 flex flex-col gap-3" aria-labelledby={`title-${launch.id}`}>
      <div className="flex items-center justify-between gap-4">
        <h3 id={`title-${launch.id}`} className="text-lg font-semibold">{launch.name}</h3>
        <button aria-pressed={isFav} aria-label="Toggle favorite" className={`btn ${isFav ? 'border-pink-600' : ''}`} onClick={() => fav.toggle(launch.id)}>
          <Heart className={`w-4 h-4 ${isFav ? 'fill-pink-500' : ''}`} />
          {isFav ? 'Saved' : 'Save'}
        </button>
      </div>
      <div className="text-sm flex items-center gap-2 text-zinc-300">
        <Calendar className="w-4 h-4" />
        <time dateTime={launch.date_utc}>{date}</time>
      </div>
      <div>
        <StatusBadge success={launch.success} />
      </div>
      <div className="flex gap-3">
        <Link href={`/launches/${launch.id}`} className="btn">Details</Link>
        {launch.links?.article && <a className="btn" href={launch.links.article} target="_blank" rel="noreferrer">Article</a>}
        {launch.links?.wikipedia && <a className="btn" href={launch.links.wikipedia} target="_blank" rel="noreferrer">Wiki</a>}
      </div>
    </article>
  )
}
