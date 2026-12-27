import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/screen';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import { colors, fonts } from '@/theme';

export default function AccountScreen() {
  const { session } = useAuth();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setError(null);
    setDeleting(true);

    // Appen får inte ta bort konton själv. Det gör vår funktion på Supabase.
    const { error } = await supabase.functions.invoke('delete-account', { method: 'POST' });

    if (error) {
      setDeleting(false);
      setError('Kontot kunde inte tas bort. Försök igen.');
      return;
    }
    // Kontot finns inte längre, så det räcker att glömma inloggningen i telefonen.
    await supabase.auth.signOut({ scope: 'local' });
  }

  return (
    <Screen>
      <View style={styles.container}>
        <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}>
          <Text style={styles.link}>Tillbaka</Text>
        </Pressable>

        <Text style={styles.title}>Mitt konto</Text>

        <View style={styles.card}>
          <Text style={styles.label}>E-post</Text>
          <Text style={styles.value}>{session?.user.email}</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          style={styles.button}
          onPress={() => supabase.auth.signOut({ scope: 'local' })}>
          <Text style={styles.buttonText}>Logga ut</Text>
        </Pressable>

        <View style={styles.danger}>
          {confirming ? (
            <>
              <Text style={styles.value}>Ta bort kontot för alltid? Det går inte att ångra.</Text>
              {error && <Text style={styles.error}>{error}</Text>}
              <Pressable
                accessibilityRole="button"
                style={[styles.button, styles.dangerButton]}
                onPress={handleDelete}
                disabled={deleting}>
                {deleting ? (
                  <ActivityIndicator color={colors.text} />
                ) : (
                  <Text style={styles.buttonText}>Ja, ta bort kontot</Text>
                )}
              </Pressable>
              <Pressable
                accessibilityRole="button"
                style={styles.button}
                onPress={() => {
                  setConfirming(false);
                  setError(null);
                }}
                disabled={deleting}>
                <Text style={styles.buttonText}>Avbryt</Text>
              </Pressable>
            </>
          ) : (
            <Pressable accessibilityRole="button" onPress={() => setConfirming(true)}>
              <Text style={styles.dangerLink}>Ta bort konto</Text>
            </Pressable>
          )}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingVertical: 24, gap: 16 },
  link: { fontFamily: fonts.body, fontSize: 16, color: colors.cyan, paddingVertical: 8 },
  title: { fontFamily: fonts.heading, fontSize: 36, color: colors.text },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    gap: 4,
  },
  label: { fontFamily: fonts.body, fontSize: 14, color: colors.textMuted },
  value: { fontFamily: fonts.body, fontSize: 16, lineHeight: 24, color: colors.text },
  button: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.text },
  danger: { marginTop: 'auto', gap: 12 },
  dangerButton: { borderColor: colors.pink },
  dangerLink: {
    fontFamily: fonts.body,
    fontSize: 16,
    color: colors.pink,
    textAlign: 'center',
    paddingVertical: 12,
  },
  error: { fontFamily: fonts.body, color: colors.pink },
});
