import { useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { theme as t } from '../src/theme';
import { GENRES, label } from '../src/discover/api';
import { getGenres, setGenres } from '../src/discover/prefs';
import { H1, Body, Btn, screen, pad } from '../src/components/ui';

export default function Genres() {
  const router = useRouter();
  const [sel, setSel] = useState<string[]>(getGenres());
  const toggle = (g: string) => setSel(s => (s.includes(g) ? s.filter(x => x !== g) : [...s, g]));
  return (
    <ScrollView style={screen} contentContainerStyle={pad}>
      <H1>What do you like to read?</H1>
      <Body dim>Pick a few. You can change them any time.</Body>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginVertical: 24 }}>
        {GENRES.map(g => { const on = sel.includes(g); return (
          <Pressable key={g} onPress={() => toggle(g)} style={{ paddingVertical: 10, paddingHorizontal: 16, borderRadius: 999, backgroundColor: on ? t.amber : t.card }}>
            <Text style={{ fontFamily: t.font.bold, color: on ? t.onAmber : t.text }}>{label(g)}</Text></Pressable>); })}
      </View>
      <Btn title="Show my books" disabled={!sel.length} onPress={() => { setGenres(sel); router.replace('/(tabs)/discover'); }} />
    </ScrollView>
  );
}
