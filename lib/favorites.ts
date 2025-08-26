'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type FavState = {
  ids: string[];
  toggle: (id: string) => void;
  remove: (id: string) => void;
  has: (id: string) => boolean;
  clear: () => void;
}

export const useFavorites = create<FavState>()(persist((set, get) => ({
  ids: [],
  toggle: (id: string) => set(s => ({
    ids: s.ids.includes(id) ? s.ids.filter(x => x !== id) : [...s.ids, id]
  })),
  remove: (id: string) => set(s => ({ ids: s.ids.filter(x => x !== id) })),
  has: (id: string) => get().ids.includes(id),
  clear: () => set({ ids: [] })
}), { name: 'spx-favorites' }));
