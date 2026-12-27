import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/primary-button';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { authErrorMessage } from '@/lib/auth-errors';
import { supabase } from '@/lib/supabase';
import { isEmail } from '@/lib/validation';
import { colors, fonts } from '@/theme';

export default function ForgotScreen() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit() {
    setError(null);
    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      // Hit skickas man från mejlet. Blir exp://... i Expo Go och spel://... i den färdiga appen.
      redirectTo: Linking.createURL('/reset-password'),
    });

    setLoading(false);
    if (error) setError(authErrorMessage(error));
    else setSent(true);
  }

  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.title}>Glömt lösenord</Text>

        {sent ? (
          // Vi säger inte om kontot finns, så att ingen kan ta reda på vilka som har konto.
          <Text style={styles.body}>
            Om det finns ett konto för {email.trim()} har vi skickat en länk. Öppna den på den här
            telefonen.
          </Text>
        ) : (
          <>
            <Text style={styles.body}>
              Skriv din e-post så skickar vi en länk där du väljer ett nytt lösenord.
            </Text>
            <TextField
              placeholder="E-post"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
            />
            {error && <Text style={styles.error}>{error}</Text>}
            <PrimaryButton
              title="Skicka länk"
              onPress={handleSubmit}
              loading={loading}
              disabled={!isEmail(email)}
            />
          </>
        )}

        <Pressable onPress={() => router.replace('/login')}>
          <Text style={styles.link}>Tillbaka till inloggningen</Text>
        </Pressable>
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
