import * as SecureStore from 'expo-secure-store';

export type ResolvedFile = { filename: string; size: number; url: string };
const BASE = 'https://api.real-debrid.com/rest/1.0';
export const saveToken = (t: string) => SecureStore.setItemAsync('rd_token', t.trim());
export const getToken = () => SecureStore.getItemAsync('rd_token');

async function rd(path: string, init: RequestInit = {}) {
  const res = await fetch(BASE + path, { ...init, headers: { Authorization: `Bearer ${await getToken()}`, ...(init.headers || {}) } });
  if (!res.ok) throw new Error(`Real-Debrid ${res.status}: ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}
const form = (o: Record<string, string>) => ({ method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(o).toString() });
const unrestrict = async (link: string): Promise<ResolvedFile> => {
  const r = await rd('/unrestrict/link', form({ link }));
  return { filename: r.filename, size: r.filesize, url: r.download };
};

export const validate = async () => { try { await rd('/user'); return true; } catch { return false; } };

export async function resolve(input: string, onProgress?: (p: number) => void): Promise<ResolvedFile[]> {
  if (!input.startsWith('magnet:')) return [await unrestrict(input)];
  const { id } = await rd('/torrents/addMagnet', form({ magnet: input }));
  await rd(`/torrents/selectFiles/${id}`, form({ files: 'all' }));
  for (;;) {
    const info = await rd(`/torrents/info/${id}`);
    onProgress?.(info.progress / 100);
    if (info.status === 'downloaded') return Promise.all((info.links as string[]).map(unrestrict));
    if (['error', 'dead', 'magnet_error', 'virus'].includes(info.status)) throw new Error(`Transfer failed: ${info.status}`);
    await new Promise(r => setTimeout(r, 3000));
  }
}
