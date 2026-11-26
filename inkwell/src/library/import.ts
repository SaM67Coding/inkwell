import * as DocumentPicker from 'expo-document-picker';
import * as FS from 'expo-file-system';
import { db } from '../db';

const typeOf = (name: string) => {
  const e = name.split('.').pop()?.toLowerCase();
  if (e === 'epub') return 'epub';
  if (e === 'pdf') return 'pdf';
  if (['m4b', 'mp3', 'm4a', 'aac', 'flac', 'ogg', 'opus'].includes(e ?? '')) return 'audio';
  return null;
};
export const guessTitle = (n: string) => n.replace(/\.[^.]+$/, '').replace(/_+/g, ' ').trim();

export async function addFileToLibrary(uri: string, name: string) {
  const type = typeOf(name);
  if (!type) throw new Error(`Unsupported file type: ${name}`);
  const dir = FS.documentDirectory + 'books/';
  await FS.makeDirectoryAsync(dir, { intermediates: true }).catch(() => {});
  const dest = dir + Date.now() + '_' + name.replace(/[^\w.\- ]/g, '_');
  await FS.copyAsync({ from: uri, to: dest });
  db.runSync('INSERT INTO books (type,title,file_uri,added_at) VALUES (?,?,?,?)', [type, guessTitle(name), dest, Date.now()]);
}

export async function pickAndImport(): Promise<number> {
  const res = await DocumentPicker.getDocumentAsync({ multiple: true, copyToCacheDirectory: true, type: '*/*' });
  if (res.canceled) return 0;
  let n = 0;
  for (const a of res.assets) { await addFileToLibrary(a.uri, a.name); n++; }
  return n;
}
