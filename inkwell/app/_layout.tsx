import 'react-native-gesture-handler';
import { Stack } from 'expo-router';
import { useFonts, Lora_600SemiBold } from '@expo-google-fonts/lora';
import { Nunito_400Regular, Nunito_700Bold } from '@expo-google-fonts/nunito';
import { migrate } from '../src/db';
import { theme as t } from '../src/theme';

migrate();
export default function Root() {
  const [ok] = useFonts({ Lora_600SemiBold, Nunito_400Regular, Nunito_700Bold });
  if (!ok) return null;
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: t.bg }, animation: 'fade' }} />;
}
