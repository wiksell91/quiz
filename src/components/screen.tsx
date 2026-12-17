import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/theme';

// Bakgrund som alla skärmar använder: mörk gradient + säkra marginaler (notch m.m.).
export function Screen({ children }: { children: ReactNode }) {
  return (
    <LinearGradient
      colors={[colors.backgroundAlt, colors.background]}
      style={styles.fill}>
      <SafeAreaView style={styles.content}>{children}</SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 20 },
});
