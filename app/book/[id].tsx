import { useState } from 'react';
import { ScrollView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { db, BookRow } from '../../src/db';
import { useBookFact } from '../../src/facts/useBookFact';
import { H1, Btn, Field, FactCard, screen, pad } from '../../src/components/ui';

export default function BookScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const row = db.getFirstSync<BookRow>('SELECT * FROM books WHERE id=?', [Number(id)]);
  const [f, setF] = useState({ title: row?.title ?? '', author: row?.author ?? '', narrator: row?.narrator ?? '',
    series: row?.series ?? '', series_no: row?.series_no?.toString() ?? '', description: row?.description ?? '', cover_uri: row?.cover_uri ?? '' });
  const [fact, dismiss] = useBookFact(row ?? undefined);
  if (!row) return null;
  const set = (k: keyof typeof f) => (v: string) => setF(s => ({ ...s, [k]: v }));
  const save = () => {
    db.runSync('UPDATE books SET title=?,author=?,narrator=?,series=?,series_no=?,description=?,cover_uri=?,last_opened_at=? WHERE id=?',
      [f.title, f.author || null, f.narrator || null, f.series || null, f.series_no ? Number(f.series_no) : null, f.description || null, f.cover_uri || null, Date.now(), row.id]);
    db.runSync('DELETE FROM book_facts WHERE book_id=?', [row.id]); // refresh facts after metadata change
    router.back();
  };
  const remove = () => Alert.alert('Delete book?', 'Removes it from your library.', [
    { text: 'Cancel' }, { text: 'Delete', style: 'destructive', onPress: () => { db.runSync('DELETE FROM books WHERE id=?', [row.id]); router.back(); } }]);
  return (
    <ScrollView style={screen} contentContainerStyle={pad} keyboardShouldPersistTaps="handled">
      <H1>Details</H1>
      <FactCard fact={fact} onDismiss={dismiss} />
      <Field label="Title" value={f.title} onChangeText={set('title')} />
      <Field label="Author" value={f.author} onChangeText={set('author')} />
      <Field label="Narrator" value={f.narrator} onChangeText={set('narrator')} />
      <Field label="Series" value={f.series} onChangeText={set('series')} />
      <Field label="Series number" value={f.series_no} onChangeText={set('series_no')} keyboardType="decimal-pad" />
      <Field label="Cover image URL" value={f.cover_uri} onChangeText={set('cover_uri')} autoCapitalize="none" />
      <Field label="Description" value={f.description} onChangeText={set('description')} multiline />
      <Btn title="Save changes" onPress={save} />
      <Btn title="Delete book" onPress={remove} />
    </ScrollView>
  );
}
