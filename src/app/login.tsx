import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'; // NYTT: ActivityIndicator

import { Screen } from '@/components/screen';
import { supabase } from '@/lib/supabase'; // NYTT
import { colors, fonts } from '@/theme';

export default function LoginScreen() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); // NYTT
  const [error, setError] = useState<string | null>(null); // NYTT

  // NYTT: ersätter gamla handleSubmit
  async function handleSubmit() {
    setError(null);
    setLoading(true);

    const { error } = isSignUp
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }
  }

  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.title}>{isSignUp ? 'Skapa konto' : 'Logga in'}</Text>

        <TextInput
          style={styles.input}
          placeholder="E-post"
          placeholderTextColor={colors.textMuted}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Lösenord"
          placeholderTextColor={colors.textMuted}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {error && <Text style={styles.error}>{error}</Text>}{/* NYTT */}

        {/* NYTT: disabled + snurra */}
        <Pressable style={styles.button} onPress={handleSubmit} disabled={loading}>
          {loading ? (
            <ActivityIndicator color={colors.text} />
          ) : (
            <Text style={styles.buttonText}>{isSignUp ? 'Skapa konto' : 'Logga in'}</Text>
          )}
        </Pressable>

        <Pressable onPress={() => setIsSignUp(!isSignUp)}>
          <Text style={styles.switchText}>
            {isSignUp ? 'Har du redan ett konto? Logga in' : 'Ny här? Skapa konto'}
          </Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', gap: 14 },
  title: { fontFamily: fonts.heading, fontSize: 36, color: colors.text, marginBottom: 12 },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 16,
  },
  button: {
    backgroundColor: colors.pink,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.text },
  switchText: { fontFamily: fonts.body, color: colors.cyan, textAlign: 'center', marginTop: 8 },
  error: { fontFamily: fonts.body, color: colors.pink, textAlign: 'center' }, // NYTT
});