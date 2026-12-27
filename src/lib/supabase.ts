import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY!;

// En enda klient som hela appen delar.
export const supabase = createClient(url, key, {
  auth: {
    storage: AsyncStorage, // sparar inloggningen i telefonen
    autoRefreshToken: true, // förnyar inloggningen automatiskt
    persistSession: true, // du är kvar inloggad när du öppnar appen igen
    detectSessionInUrl: false, // reset-password.tsx läser länken själv
    flowType: 'pkce', // länkar i mejl fungerar bara på telefonen som bad om dem
  },
});