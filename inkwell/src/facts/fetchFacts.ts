export type Fact = { text: string; source: 'openlibrary' | 'wikipedia' };
const J = async (u: string) => { const r = await fetch(u); if (!r.ok) throw new Error(String(r.status)); return r.json(); };
const first = (s: string, n = 2) => (s.match(/[^.!?]+[.!?]+(\s|$)/g) || [s]).slice(0, n).join('').trim();
async function wiki(q: string): Promise<string | null> {
  try {
    const s = await J(`https://en.wikipedia.org/w/api.php?action=opensearch&limit=1&format=json&origin=*&search=${encodeURIComponent(q)}`);
    const t = s[1]?.[0]; if (!t) return null;
    const p = await J(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(t)}`);
    return p.type === 'standard' && p.extract ? first(p.extract) : null;
  } catch { return null; }
}
export async function fetchFacts(title: string, author?: string | null): Promise<Fact[]> {
  const f: Fact[] = [];
  try {
    const q = new URLSearchParams({ title, limit: '1' }); if (author) q.set('author', author);
    const d = (await J(`https://openlibrary.org/search.json?${q}`)).docs?.[0];
    if (d?.first_publish_year) f.push({ text: `First published in ${d.first_publish_year}.`, source: 'openlibrary' });
    if (d?.edition_count > 1) f.push({ text: `It has ${d.edition_count} known editions.`, source: 'openlibrary' });
    if (d?.subject?.length) f.push({ text: `Themes: ${d.subject.slice(0, 4).join(', ')}.`, source: 'openlibrary' });
  } catch {}
  const [b, p] = await Promise.all([wiki(`${title} ${author ?? ''} book`), author ? wiki(author) : Promise.resolve(null)]);
  if (b) f.push({ text: b, source: 'wikipedia' });
  if (p) f.push({ text: `About ${author}: ${p}`, source: 'wikipedia' });
  return f;
}
