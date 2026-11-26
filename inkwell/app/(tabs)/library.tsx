import { useCallback, useState } from 'react';
import { View, Text, FlatList, Pressable, Alert } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { db, BookRow } from '../../src/db';
import { pickAndImport } from '../../src/library/import';
import { theme as t } from '../../src/theme';
import { H1, Body, Btn, screen, pad } from '../../src/components/ui';

export default function Library() {
  const router = useRouter();
  const [books, setBooks] = useState<BookRow[]>([]);
  const load = () => setBooks(db.getAllSync<BookRow>('SELECT * FROM books ORDER BY added_at DESC'));
  useFocusEffect(useCallback(load, []));
  const add = async () => { try { const n = await pickAndImport(); if (n) load(); } catch (e: any) { Alert.alert('Import failed', e.message); } };
  return (
    <View style={screen}>
      <FlatList data={books} keyExtractor={b => String(b.id)} contentContainerStyle={pad}
        ListHeaderComponent={<View style={{ gap: 14, marginBottom: 20 }}><H1>Library</H1>
          <Btn title="Import files (m4b, mp3, epub, pdf)" onPress={add} />
          <Btn title="Add from link or magnet" onPress={() => router.push('/add-source')} /></View>}
        ListEmptyComponent={<Body dim>Nothing here yet. Import a file or add a link to start your shelf.</Body>}
        renderItem={({ item: b }) => (
          <Pressable onPress={() => router.push({ pathname: '/book/[id]', params: { id: String(b.id) } })}
            style={{ flexDirection: 'row', gap: 14, padding: 14, marginBottom: 10, borderRadius: t.radius, backgroundColor: t.card }}>
            <Image source={b.cover_uri} style={{ width: 54, height: 80, borderRadius: 10, backgroundColor: t.cardHi }} />
            <View style={{ flex: 1, justifyContent: 'center' }}>
              <Text numberOfLines={2} style={{ color: t.text, fontFamily: t.font.bold }}>{b.title}</Text>
              <Text style={{ color: t.muted, fontFamily: t.font.body }}>{b.author ?? 'Unknown author'} · {b.type}</Text>
            </View>
          </Pressable>
        )} />
    </View>
  );
}
