'use client';
import { useMemo } from 'react';
import { LaunchQueryParams } from '@/lib/spacex';
import { useSearchParams, useRouter } from 'next/navigation';

function useURLState() {
  const sp = useSearchParams();
  const router = useRouter();
  const params = Object.fromEntries(sp.entries());
  function set(next: Record<string, string | null | undefined>) {
    const p = new URLSearchParams(sp.toString());
    for (const [k,v] of Object.entries(next)) {
      if (v === null || v === undefined || v === '') p.delete(k);
      else p.set(k, String(v));
    }
    router.replace('/?' + p.toString());
  }
  return { params, set };
}

export default function Filters() {
  const { params, set } = useURLState();

  return (
    <form className="card p-4 flex flex-wrap gap-3 items-end" onSubmit={e => e.preventDefault()} aria-label="Launch filters">
      <div className="flex flex-col gap-1">
        <label className="text-sm" htmlFor="search">Search</label>
        <input id="search" className="input" placeholder="Mission name..." defaultValue={params.search ?? ''}
          onChange={(e) => set({ search: e.target.value, page: '1' })}/>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm" htmlFor="upcoming">When</label>
        <select id="upcoming" className="select" defaultValue={params.upcoming ?? ''}
          onChange={(e) => set({ upcoming: e.target.value, page: '1' })}>
          <option value="">All</option>
          <option value="true">Upcoming</option>
          <option value="false">Past</option>
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm" htmlFor="success">Outcome</label>
        <select id="success" className="select" defaultValue={params.success ?? ''}
          onChange={(e) => set({ success: e.target.value, page: '1' })}>
          <option value="">Any</option>
          <option value="true">Success</option>
          <option value="false">Failure</option>
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm" htmlFor="from">From</label>
        <input id="from" type="date" className="input" defaultValue={params.from ?? ''}
          onChange={(e) => set({ from: e.target.value, page: '1' })}/>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm" htmlFor="to">To</label>
        <input id="to" type="date" className="input" defaultValue={params.to ?? ''}
          onChange={(e) => set({ to: e.target.value, page: '1' })}/>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm" htmlFor="sort">Sort</label>
        <select id="sort" className="select" defaultValue={params.sort ?? 'date_desc'}
          onChange={(e) => set({ sort: e.target.value })}>
          <option value="date_desc">Date ↓</option>
          <option value="date_asc">Date ↑</option>
          <option value="name_asc">Name A–Z</option>
          <option value="name_desc">Name Z–A</option>
        </select>
      </div>
    </form>
  );
}
