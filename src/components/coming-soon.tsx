import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/screen';
import { colors, fonts } from '@/theme';

// Tillfällig skärm för spellägen vi inte byggt än.
export function ComingSoon({ title, accent }: { title: string; accent: string }) {
  return (
    <Screen>
      <View style={styles.center}>
        <Text style={[styles.title, { color: accent }]}>{title}</Text>
        <Text style={styles.body}>Kommer snart – det här bygger vi i nästa steg.</Text>
        <Pressable onPress={() => router.back()} style={styles.button}>
          <Text style={styles.buttonText}>Tillbaka</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  title: { fontFamily: fonts.heading, fontSize: 32 },
  body: { fontFamily: fonts.body, fontSize: 16, color: colors.textMuted, textAlign: 'center' },
  button: {
    marginTop: 12,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 999,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  buttonText: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.text },
});
