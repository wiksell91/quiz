import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/primary-button';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { useAuth } from '@/lib/auth';
import { authErrorMessage } from '@/lib/auth-errors';
import { supabase } from '@/lib/supabase';
import { isPassword } from '@/lib/validation';
import { colors, fonts } from '@/theme';

// Hit kommer man från länken i mejlet: /reset-password?code=...
export default function ResetPasswordScreen() {
  const { session } = useAuth();
  const { code } = useLocalSearchParams<{ code?: string }>();
  const usedCode = useRef<string | null>(null);
  const [status, setStatus] = useState<'checking' | 'ready' | 'invalid'>('checking');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!code) {
      setStatus('invalid');
      return;
    }
    // Koden fungerar bara en gång, så vi ser till att aldrig skicka den två gånger.
    if (usedCode.current === code) return;
    usedCode.current = code;

    setStatus('checking');
    // Byt koden mot en inloggning. Då får vi lov att ändra lösenordet.
    supabase.auth.exchangeCodeForSession(code).then(({ error }) => {
      setStatus(error ? 'invalid' : 'ready');
    });
  }, [code]);

  async function handleSubmit() {
    setError(null);
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);

    if (error) setError(authErrorMessage(error));
    else router.replace('/');
  }

  async function handleCancel() {
    // Länken loggade in oss. Logga ut igen om man ångrar sig.
    await supabase.auth.signOut({ scope: 'local' });
    router.replace('/login');
  }

  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.title}>Nytt lösenord</Text>

        {status === 'checking' && <ActivityIndicator color={colors.text} />}

        {status === 'invalid' && (
          <>
            <Text style={styles.body}>
              Länken är för gammal eller redan använd. Den måste också öppnas på samma telefon som du
              bad om den på.
            </Text>
            <PrimaryButton
              title="Tillbaka"
              onPress={() => router.replace(session ? '/' : '/login')}
            />
          </>
        )}

        {status === 'ready' && (
          <>
            <TextField
              placeholder="Nytt lösenord (minst 6 tecken)"
              value={password}
              onChangeText={setPassword}
              autoComplete="new-password"
              secureTextEntry
            />
            {error && <Text style={styles.error}>{error}</Text>}
            <PrimaryButton
              title="Spara lösenord"
              onPress={handleSubmit}
              loading={loading}
              disabled={!isPassword(password)}
            />
            <Pressable onPress={handleCancel}>
              <Text style={styles.link}>Avbryt</Text>
            </Pressable>
          </>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', gap: 14 },
  title: { fontFamily: fonts.heading, fontSize: 36, color: colors.text },
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 24, color: colors.textMuted },
  link: { fontFamily: fonts.body, color: colors.cyan, textAlign: 'center', marginTop: 8 },
  error: { fontFamily: fonts.body, color: colors.pink, textAlign: 'center' },
});
