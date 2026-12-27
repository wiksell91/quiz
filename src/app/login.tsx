import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/primary-button';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { authErrorMessage } from '@/lib/auth-errors';
import { supabase } from '@/lib/supabase';
import { isEmail, isPassword } from '@/lib/validation';
import { colors, fonts } from '@/theme';

export default function LoginScreen() {
  // true = "Skapa konto", false = "Logga in"
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Räknas ut varje gång skärmen ritas, så det behövs inget eget useState.
  const canSubmit = isEmail(email) && isPassword(password);

  async function handleSubmit() {
    setError(null);
    setLoading(true);

    const credentials = { email: email.trim(), password };
    const { data, error } = isSignUp
      ? await supabase.auth.signUp(credentials)
      : await supabase.auth.signInWithPassword(credentials);

    setLoading(false);

    if (error) {
      setError(authErrorMessage(error));
    } else if (!data.session) {
      // Händer när "Confirm email" är på i Supabase.
      setError('Kolla mejlen och bekräfta kontot. Logga sedan in.');
    }
    // Vid lyckad inloggning byter _layout.tsx skärm av sig själv.
  }

  function switchMode() {
    setIsSignUp(!isSignUp);
    setError(null);
  }

  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.title}>{isSignUp ? 'Skapa konto' : 'Logga in'}</Text>

        <TextField
          placeholder="E-post"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
        />
        <TextField
          placeholder={isSignUp ? 'Lösenord (minst 6 tecken)' : 'Lösenord'}
          value={password}
          onChangeText={setPassword}
          autoComplete={isSignUp ? 'new-password' : 'current-password'}
          secureTextEntry
        />

        {error && <Text style={styles.error}>{error}</Text>}

        <PrimaryButton
          title={isSignUp ? 'Skapa konto' : 'Logga in'}
          onPress={handleSubmit}
          loading={loading}
          disabled={!canSubmit}
        />

        <Pressable onPress={switchMode}>
          <Text style={styles.link}>
            {isSignUp ? 'Har du redan ett konto? Logga in' : 'Ny här? Skapa konto'}
          </Text>
        </Pressable>

        {!isSignUp && (
          <Pressable onPress={() => router.push('/forgot')}>
            <Text style={styles.linkMuted}>Glömt lösenord?</Text>
          </Pressable>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', gap: 14 },
  title: { fontFamily: fonts.heading, fontSize: 36, color: colors.text, marginBottom: 12 },
  link: { fontFamily: fonts.body, color: colors.cyan, textAlign: 'center', marginTop: 8 },
  linkMuted: { fontFamily: fonts.body, color: colors.textMuted, textAlign: 'center' },
  error: { fontFamily: fonts.body, color: colors.pink, textAlign: 'center' },
});
