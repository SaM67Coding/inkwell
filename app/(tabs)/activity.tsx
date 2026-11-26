import { ScrollView } from 'react-native';
import { db } from '../../src/db';
import { H1, Body, screen, pad } from '../../src/components/ui';

export default function Activity() {
  const c = db.getFirstSync<{ n: number; a: number; r: number }>(
    "SELECT COUNT(*) n, SUM(type='audio') a, SUM(type IN ('epub','pdf')) r FROM books");
  return (
    <ScrollView style={screen} contentContainerStyle={pad}>
      <H1>Activity</H1>
      <Body>{`${c?.n ?? 0} books in your library (${c?.a ?? 0} audio, ${c?.r ?? 0} reading).`}</Body>
      <Body dim>Listening and reading stats will appear once the player and reader are built.</Body>
    </ScrollView>
  );
}
