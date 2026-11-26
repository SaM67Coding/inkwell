import { useEffect, useState } from 'react';
import { db } from '../db';
import { fetchFacts } from './fetchFacts';
type Row = { id: number; text: string; source: string; shown: number };

export function useBookFact(book?: { id: number; title: string; author: string | null }) {
  const [fact, setFact] = useState<Row | null>(null);
  useEffect(() => {
    if (!book) return;
    let live = true;
    (async () => {
      const load = () => db.getAllSync<Row>('SELECT * FROM book_facts WHERE book_id=?', [book.id]);
      let rows = load();
      if (!rows.length) {
        for (const f of await fetchFacts(book.title, book.author))
          db.runSync('INSERT INTO book_facts (book_id,text,source) VALUES (?,?,?)', [book.id, f.text, f.source]);
        rows = load();
      }
      if (!rows.length) return;
      let pool = rows.filter(r => !r.shown);
      if (!pool.length) { db.runSync('UPDATE book_facts SET shown=0 WHERE book_id=?', [book.id]); pool = rows; }
      const pick = pool[Math.floor(Math.random() * pool.length)];
      db.runSync('UPDATE book_facts SET shown=1 WHERE id=?', [pick.id]);
      if (live) setFact(pick);
    })().catch(() => {});
    return () => { live = false; };
  }, [book?.id]);
  return [fact, () => setFact(null)] as const;
}
