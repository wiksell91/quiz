import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '@/theme';

type Props = {
  title: string;
  subtitle: string;
  emoji: string;
  accent: string;
  onPress: () => void;
};

// Ett stort, tryckbart kort för att välja spelläge på startskärmen.
export function ModeCard({ title, subtitle, emoji, accent, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { borderColor: accent, transform: [{ scale: pressed ? 0.97 : 1 }] },
      ]}>
      <View style={[styles.icon, { backgroundColor: accent }]}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <Text style={[styles.arrow, { color: accent }]}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 18,
    borderRadius: 22,
    borderWidth: 1.5,
    backgroundColor: colors.surface,
  },
  icon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 26 },
  texts: { flex: 1, gap: 4 },
  title: { fontFamily: fonts.heading, fontSize: 20, color: colors.text },
  subtitle: { fontFamily: fonts.body, fontSize: 14, color: colors.textMuted },
  arrow: { fontFamily: fonts.heading, fontSize: 32 },
});
