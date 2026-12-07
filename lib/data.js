import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import { loadItems, loadShows } from './books';
import { getCardPhotoUrls } from './photos';
import { todayISO } from './dates';

/*
  Cached reads for pages. Everything is tagged 'books'; the refresh route
  (Publish site menu in Books, plus a daily cron) expires the tag.
  cacheLife('days') is a safety net if a refresh is ever missed.

  The two functions that call outside services (Google Sheets, and Vercel
  Blob's list(), which is billed as an Advanced Operation) use
  'use cache: remote'. Plain 'use cache' lives in each serverless instance's
  memory, so after every refresh each page (home, /inventory and every
  /inventory/<id>) re-ran them on its own, and so did bot requests that skip
  the static shell. The remote cache is shared, so they run about once per
  refresh (and once per deploy) instead.
*/

export const BOOKS_TAG = 'books';

export async function getInventory() {
  'use cache: remote';
  cacheTag(BOOKS_TAG);
  cacheLife('days');

  const [items, photoUrl] = await Promise.all([loadItems(), getCardPhotoUrls()]);
  return {
    updatedAt: todayISO(),
    items: items.map((item) => ({
      ...item,
      image: photoUrl(item.id, 'front'),
      imageBack: photoUrl(item.id, 'back'),
    })),
  };
}

export async function getItem(id) {
  'use cache';
  cacheTag(BOOKS_TAG);
  cacheLife('days');

  const { items } = await getInventory();
  return items.find((i) => i.id === String(id)) ?? null;
}

export async function getShows() {
  'use cache: remote';
  cacheTag(BOOKS_TAG);
  cacheLife('days');

  const shows = await loadShows();
  return { today: todayISO(), shows };
}

/** Shows that haven't ended yet, as of the last refresh. */
export async function getUpcomingShows(limit) {
  'use cache';
  cacheTag(BOOKS_TAG);
  cacheLife('days');

  const { today, shows } = await getShows();
  const upcoming = shows.filter((s) => s.end >= today);
  return limit ? upcoming.slice(0, limit) : upcoming;
}
