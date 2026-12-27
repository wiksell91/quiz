import type { AuthError } from '@supabase/supabase-js';

// Översätter Supabase felkoder till svenska.
// Vi jämför error.code och inte error.message, eftersom texten kan ändras.
const messages: Record<string, string> = {
  invalid_credentials: 'Fel e-post eller lösenord.',
  user_already_exists: 'Det finns redan ett konto med den e-posten. Logga in i stället.',
  email_exists: 'Det finns redan ett konto med den e-posten. Logga in i stället.',
  weak_password: 'Lösenordet är för svagt. Välj ett längre.',
  same_password: 'Välj ett annat lösenord än det du hade förut.',
  email_address_invalid: 'E-postadressen ser inte rätt ut.',
  email_not_confirmed: 'Bekräfta kontot via länken i mejlet först.',
  email_address_not_authorized: 'Vi kan inte skicka mejl till den adressen än.',
  over_request_rate_limit: 'För många försök. Vänta en stund och försök igen.',
  over_email_send_rate_limit: 'För många mejl på kort tid. Försök igen om en stund.',
  otp_expired: 'Länken är för gammal. Be om en ny.',
  flow_state_expired: 'Länken är för gammal. Be om en ny.',
  flow_state_not_found: 'Länken går inte att använda. Be om en ny.',
};

export function authErrorMessage(error: AuthError): string {
  // Det här felet får vi när telefonen inte når Supabase.
  if (error.name === 'AuthRetryableFetchError') {
    return 'Ingen kontakt med servern. Kontrollera ditt internet.';
  }
  return messages[error.code ?? ''] ?? 'Något gick fel. Försök igen.';
}
