import * as FS from 'expo-file-system';
import { addFileToLibrary } from '../library/import';

export async function downloadAndImport(file: { filename: string; url: string }, onProgress: (p: number) => void) {
  const tmp = FS.cacheDirectory + file.filename.replace(/[^\w.\- ]/g, '_');
  const task = FS.createDownloadResumable(file.url, tmp, {}, d => onProgress(d.totalBytesWritten / (d.totalBytesExpectedToWrite || 1)));
  const res = await task.downloadAsync();
  if (!res) throw new Error('Download cancelled');
  await addFileToLibrary(res.uri, file.filename);
}

export function classify(input: string): 'magnet' | 'direct' | 'url' | 'invalid' {
  const s = input.trim();
  if (s.startsWith('magnet:?')) return 'magnet';
  if (!/^https?:\/\//i.test(s)) return 'invalid';
  return /\.(m4b|mp3|m4a|epub|pdf)(\?|$)/i.test(s) ? 'direct' : 'url';
}
