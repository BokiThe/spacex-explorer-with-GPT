import { z } from 'zod';

const BaseLink = z.object({
  article: z.string().url().nullable().optional(),
  wikipedia: z.string().url().nullable().optional(),
  webcast: z.string().url().nullable().optional(),
  presskit: z.string().url().nullable().optional()
}).partial();

const Flickr = z.object({
  original: z.array(z.string().url()).optional().default([])
}).partial();

export const LaunchSchema = z.object({
  id: z.string(),
  name: z.string(),
  date_utc: z.string(),
  success: z.boolean().nullable().optional(),
  details: z.string().nullable().optional(),
  links: z.object({
    patch: z.object({ small: z.string().nullable().optional(), large: z.string().nullable().optional() }).partial(),
    reddit: z.any().optional(),
    flickr: Flickr,
    webcast: z.string().url().nullable().optional(),
    wikipedia: z.string().url().nullable().optional(),
    article: z.string().url().nullable().optional()
  }).merge(BaseLink).partial(),
  rocket: z.string().nullable().optional(),
  launchpad: z.string().nullable().optional()
});

export type Launch = z.infer<typeof LaunchSchema>;

export const RocketSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.string().optional(),
  active: z.boolean().optional(),
  stages: z.number().optional(),
  boosters: z.number().optional(),
  cost_per_launch: z.number().optional(),
  success_rate_pct: z.number().optional(),
  first_flight: z.string().optional(),
  description: z.string().optional()
});

export type Rocket = z.infer<typeof RocketSchema>;

export const LaunchpadSchema = z.object({
  id: z.string(),
  name: z.string(),
  locality: z.string().optional(),
  region: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  details: z.string().optional()
});

export type Launchpad = z.infer<typeof LaunchpadSchema>;

type QueryBody = {
  query: Record<string, unknown>,
  options: {
    page?: number;
    limit?: number;
    sort?: Record<string, 1 | -1>;
    populate?: any[];
    select?: object;
  }
};

export type LaunchQueryParams = {
  page?: number;
  limit?: number;
  upcoming?: boolean | null;
  success?: boolean | null;
  from?: string | null; // ISO
  to?: string | null;   // ISO
  search?: string | null;
  sort?: 'date_asc' | 'date_desc' | 'name_asc' | 'name_desc';
};

const API = 'https://api.spacexdata.com/v4';

async function handle(res: Response) {
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    const err: any = new Error(`HTTP ${res.status}`);
    err.status = res.status;
    err.body = text;
    throw err;
  }
  return res.json();
}

export async function queryLaunches(params: LaunchQueryParams) {
  const { page = 1, limit = 20, upcoming, success, from, to, search, sort = 'date_desc' } = params;
  const query: Record<string, any> = {};
  if (upcoming !== null && upcoming !== undefined) query['upcoming'] = upcoming;
  if (success !== null && success !== undefined) query['success'] = success;
  if (from || to) {
    query['date_utc'] = {};
    if (from) query['date_utc'].$gte = new Date(from).toISOString();
    if (to) query['date_utc'].$lte = new Date(to).toISOString();
  }
  if (search) {
    query['name'] = { $regex: search, $options: 'i' };
  }
  const sortMap: Record<string, any> = {
    date_asc: { date_utc: 1 },
    date_desc: { date_utc: -1 },
    name_asc: { name: 1 },
    name_desc: { name: -1 }
  };
  const body: QueryBody = {
    query,
    options: {
      page,
      limit,
      sort: sortMap[sort] ?? { date_utc: -1 },
      select: { name: 1, date_utc: 1, success: 1, rocket: 1, launchpad: 1, details: 1, links: 1 }
    }
  };
  const res = await fetch(`${API}/launches/query`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    next: { revalidate: 30 }
  });
  const data = await handle(res);
  const docs = z.array(LaunchSchema).parse(data.docs);
  return { ...data, docs };
}

export async function getLaunch(id: string): Promise<Launch> {
  const data = await handle(await fetch(`${API}/launches/${id}`, { next: { revalidate: 60 } }));
  return LaunchSchema.parse(data);
}

export async function getRocket(id: string): Promise<Rocket> {
  const data = await handle(await fetch(`${API}/rockets/${id}`, { next: { revalidate: 60 } }));
  return RocketSchema.parse(data);
}

export async function getLaunchpad(id: string): Promise<Launchpad> {
  const data = await handle(await fetch(`${API}/launchpads/${id}`, { next: { revalidate: 60 } }));
  return LaunchpadSchema.parse(data);
}
