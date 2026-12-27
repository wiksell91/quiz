import { ModeCard } from '@/components/mode-card';
import { Screen } from '@/components/screen';
import { supabase } from '@/lib/supabase';
import { colors, fonts } from '@/theme';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function StartScreen() {
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logo}>
            SPEL<Text style={{ color: colors.pink }}>.</Text>
          </Text>
          <Text style={styles.tagline}>Musikquiz för hela gänget</Text>
        </View>

        <Text style={styles.sectionLabel}>VÄLJ SPELLÄGE</Text>

        <View style={styles.cards}>
          <ModeCard
            title="En telefon"
            subtitle="Lägg telefonen i mitten och buzza först"
            emoji="📱"
            accent={colors.pink}
            onPress={() => router.push('/single')}
          />
          <ModeCard
            title="Flera telefoner"
            subtitle="Värden spelar musiken, alla svarar i egen mobil"
            emoji="🎧"
            accent={colors.cyan}
            onPress={() => router.push('/room')}
          />
          <ModeCard
            title="TV-läge"
            subtitle="Poängtavlan på storbildsskärmen"
            emoji="📺"
            accent={colors.violet}
            onPress={() => router.push('/tv')}
          />
        </View>
         <Pressable 
            onPress={() => supabase.auth.signOut()}>
          <Text style={styles.logout}>Logga ut</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 32, gap: 20 },
  header: { alignItems: 'center', marginBottom: 16, gap: 6 },
  logo: { fontFamily: fonts.heading, fontSize: 64, color: colors.text, letterSpacing: 4 },
  tagline: { fontFamily: fonts.body, fontSize: 16, color: colors.textMuted },
  sectionLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    letterSpacing: 2,
    color: colors.yellow,
  },
  cards: { gap: 14 },
  logout: { fontFamily: fonts.body, color: colors.textMuted, textAlign: 'center', marginTop: 12 },
});
