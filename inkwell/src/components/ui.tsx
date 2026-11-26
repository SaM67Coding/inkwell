import { Text, Pressable, TextInput, View, TextInputProps } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { theme as t } from '../theme';

export const H1 = ({ children }: { children: string }) => <Text style={{ color: t.text, fontFamily: t.font.title, fontSize: 30 }}>{children}</Text>;
export const Body = ({ children, dim }: { children: React.ReactNode; dim?: boolean }) =>
  <Text style={{ color: dim ? t.muted : t.text, fontFamily: t.font.body, fontSize: 15, lineHeight: 22 }}>{children}</Text>;
export const Btn = ({ title, onPress, disabled }: { title: string; onPress: () => void; disabled?: boolean }) => (
  <Pressable disabled={disabled} onPress={onPress}
    style={{ padding: 15, borderRadius: t.radius, alignItems: 'center', backgroundColor: disabled ? t.cardHi : t.amber }}>
    <Text style={{ fontFamily: t.font.bold, color: t.onAmber }}>{title}</Text>
  </Pressable>
);
export const Field = (p: TextInputProps & { label: string }) => (
  <View style={{ marginBottom: 14 }}>
    <Text style={{ color: t.muted, fontFamily: t.font.body, marginBottom: 6 }}>{p.label}</Text>
    <TextInput placeholderTextColor={t.muted} {...p}
      style={{ backgroundColor: t.card, color: t.text, fontFamily: t.font.body, borderRadius: 16, padding: 14 }} />
  </View>
);
export const FactCard = ({ fact, onDismiss }: { fact: { text: string; source: string } | null; onDismiss: () => void }) =>
  !fact ? null : (
    <Animated.View entering={FadeIn.duration(300)} style={{ padding: 16, borderRadius: t.radius, backgroundColor: t.card, borderWidth: 1, borderColor: t.amber, marginBottom: 16 }}>
      <Pressable onPress={onDismiss}>
        <Text style={{ color: t.amber, fontFamily: t.font.bold, fontSize: 12, marginBottom: 6 }}>Did you know? ({fact.source})</Text>
        <Text style={{ color: t.text, fontFamily: t.font.body, fontSize: 15, lineHeight: 22 }}>{fact.text}</Text>
      </Pressable>
    </Animated.View>
  );
export const screen = { flex: 1, backgroundColor: t.bg } as const;
export const pad = { padding: 20, paddingTop: 70, paddingBottom: 120 } as const;
