import { useCallback, useState } from 'react';
import { ScrollView, Text, Pressable } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { db, BookRow } from '../../src/db';
import { theme as t } from '../../src/theme';
import { H1, Body, screen, pad } from '../../src/components/ui';

export default function Home() {
  const router = useRouter();
  const [recent, setRecent] = useState<BookRow[]>([]);
  useFocusEffect(useCallback(() => setRecent(db.getAllSync<BookRow>('SELECT * FROM books ORDER BY COALESCE(last_opened_at, added_at) DESC LIMIT 10')), []));
  return (
    <ScrollView style={screen} contentContainerStyle={pad}>
      <H1>Good evening</H1>
      <Text style={{ color: t.text, fontFamily: t.font.title, fontSize: 20, marginTop: 28, marginBottom: 12 }}>Recently added</Text>
      {recent.length === 0 && <Body dim>Your shelf is empty. Head to Library to add something.</Body>}
      {recent.map(b => (
        <Pressable key={b.id} onPress={() => router.push({ pathname: '/book/[id]', params: { id: String(b.id) } })} style={{ padding: 14, marginBottom: 10, borderRadius: t.radius, backgroundColor: t.card }}>
          <Text style={{ color: t.text, fontFamily: t.font.bold }}>{b.title}</Text>
          <Text style={{ color: t.muted, fontFamily: t.font.body }}>{b.author ?? 'Unknown author'}</Text>
        </Pressable>))}
    </ScrollView>
  );
}
