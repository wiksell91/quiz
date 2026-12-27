import { AuthProvider, useAuth } from '@/lib/auth';
import { colors } from '@/theme';
import { Inter_400Regular, Inter_600SemiBold } from '@expo-google-fonts/inter';
import {
  SpaceGrotesk_500Medium,
  SpaceGrotesk_700Bold,
} from '@expo-google-fonts/space-grotesk';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

// Visa splash-skärmen tills typsnitten är laddade.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    SpaceGrotesk_500Medium,
    SpaceGrotesk_700Bold,
    Inter_400Regular,
    Inter_600SemiBold,
  });

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  // En Stack = skärmar som läggs ovanpå varandra (med tillbaka-gest).
  return (
    <AuthProvider>
      <StatusBar style="light" />
      <AppStack />
    </AuthProvider>
  );
}

function AppStack() {
  const { session, loading } = useAuth();
  if (loading) return null; // vänta tills vi vet om någon är inloggad

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
        animation: 'slide_from_right',
      }}>
      {/* Bara för inloggade */}
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="index" />
        <Stack.Screen name="single" />
        <Stack.Screen name="room" />
        <Stack.Screen name="tv" />
        <Stack.Screen name="account" />
      </Stack.Protected>

      {/* Bara för utloggade */}
      <Stack.Protected guard={!session}>
        <Stack.Screen name="login" />
        <Stack.Screen name="forgot" />
      </Stack.Protected>

      {/* För alla: länken i mejlet loggar in en medan skärmen är öppen */}
      <Stack.Screen name="reset-password" />
    </Stack>
  );
}
