export type Book = { key: string; title: string; author?: string; cover?: string; rating?: number; ratings: number; year?: number };
export const GENRES = ['fantasy','science_fiction','mystery','romance','thriller','historical_fiction','horror','biography','self_help','history','science','young_adult','cozy_mystery','poetry'];
export const label = (g: string) => g.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
const FIELDS = 'key,title,author_name,cover_i,ratings_average,ratings_count,first_publish_year';

export async function topRated(genre: string, limit = 20): Promise<Book[]> {
  const q = new URLSearchParams({ q: `subject:${genre.replace(/_/g, ' ')}`, sort: 'rating', fields: FIELDS, limit: '60', language: 'eng' });
  const res = await fetch(`https://openlibrary.org/search.json?${q}`);
  if (!res.ok) throw new Error(`Open Library ${res.status}`);
  const { docs } = await res.json();
  return docs.filter((d: any) => d.cover_i && d.ratings_average && d.ratings_count >= 10).slice(0, limit).map((d: any): Book => ({
    key: d.key, title: d.title, author: d.author_name?.[0], cover: `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg`,
    rating: d.ratings_average, ratings: d.ratings_count, year: d.first_publish_year }));
}
export async function recommend(genres: string[], limit = 30): Promise<Book[]> {
  const lists = await Promise.all(genres.map(g => topRated(g).catch(() => [] as Book[])));
  const seen = new Set<string>(), out: Book[] = [];
  for (let i = 0; out.length < limit && lists.some(l => i < l.length); i++)
    for (const l of lists) { const b = l[i]; if (b && !seen.has(b.key)) { seen.add(b.key); out.push(b); } }
  return out;
}
