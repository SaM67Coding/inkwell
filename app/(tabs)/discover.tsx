import { useEffect, useState } from 'react';
import { View, Text, ScrollView, FlatList, Pressable, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { theme as t } from '../../src/theme';
import { Book, GENRES, label, recommend, topRated } from '../../src/discover/api';
import { getGenres } from '../../src/discover/prefs';
import { H1, Body, screen } from '../../src/components/ui';

function Row({ title, books }: { title: string; books: Book[] }) {
  const router = useRouter();
  return (
    <View style={{ marginTop: 28 }}>
      <Text style={{ color: t.text, fontFamily: t.font.title, fontSize: 20, marginLeft: 20 }}>{title}</Text>
      <FlatList horizontal data={books} keyExtractor={b => b.key} showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 14, paddingTop: 12 }}
        renderItem={({ item: b }) => (
          <Pressable style={{ width: 130 }} onPress={() => router.push({ pathname: '/add-source' })}>
            <Image source={b.cover} style={{ width: 130, height: 195, borderRadius: 14, backgroundColor: t.card }} />
            <Text numberOfLines={2} style={{ color: t.text, fontFamily: t.font.bold, marginTop: 8 }}>{b.title}</Text>
            <Text numberOfLines={1} style={{ color: t.muted, fontFamily: t.font.body, fontSize: 12 }}>{b.author}</Text>
            {!!b.rating && <Text style={{ color: t.amber, fontSize: 12 }}>★ {b.rating.toFixed(1)} ({b.ratings})</Text>}
          </Pressable>)} />
    </View>
  );
}

export default function Discover() {
  const router = useRouter();
  const [forYou, setForYou] = useState<Book[] | null>(null);
  const [top, setTop] = useState<Book[]>([]);
  const [genre, setGenre] = useState<string | null>(null);
  const [byGenre, setByGenre] = useState<Book[]>([]);
  const [err, setErr] = useState('');
  useEffect(() => {
    recommend(getGenres()).then(setForYou).catch(e => setErr(e.message));
    topRated('fiction').then(setTop).catch(() => {});
  }, []);
  useEffect(() => { if (genre) topRated(genre).then(setByGenre).catch(() => setByGenre([])); }, [genre]);
  return (
    <ScrollView style={screen} contentContainerStyle={{ paddingTop: 70, paddingBottom: 120 }}>
      <View style={{ paddingHorizontal: 20 }}><H1>Discover</H1><Body dim>Something good for your evening</Body></View>
      {err ? <Body dim>{`Couldn't load: ${err}`}</Body> : forYou ? <Row title="Picked for you" books={forYou} /> : <ActivityIndicator color={t.amber} style={{ marginTop: 40 }} />}
      <Row title="Highest rated" books={top} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ padding: 20, gap: 10, marginTop: 8 }}>
        {GENRES.map(g => (
          <Pressable key={g} onPress={() => setGenre(g)} style={{ paddingVertical: 10, paddingHorizontal: 16, borderRadius: 999, backgroundColor: genre === g ? t.amber : t.card }}>
            <Text style={{ fontFamily: t.font.bold, color: genre === g ? t.onAmber : t.text }}>{label(g)}</Text></Pressable>))}
      </ScrollView>
      {genre && <Row title={`Top in ${label(genre)}`} books={byGenre} />}
      <Pressable onPress={() => router.push('/genres')} style={{ margin: 20 }}><Text style={{ color: t.amber, fontFamily: t.font.bold }}>Change my genres</Text></Pressable>
    </ScrollView>
  );
}
