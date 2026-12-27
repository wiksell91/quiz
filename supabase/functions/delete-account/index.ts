// Körs på Supabase och inte i appen. Tar bort kontot för den som anropar.
// Den hemliga nyckeln finns bara här och får aldrig läggas i appen.
import { createClient } from 'npm:@supabase/supabase-js@2';

const secretKeys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS')!);
const admin = createClient(Deno.env.get('SUPABASE_URL')!, secretKeys['default'], {
  auth: { persistSession: false, autoRefreshToken: false },
});

// Behövs för att webbversionen ska få anropa funktionen.
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') {
    return Response.json({ error: 'method_not_allowed' }, { status: 405, headers: corsHeaders });
  }

  // Vem som ska tas bort läses från inloggningen, aldrig från det appen skickar.
  // Därför kan ingen ta bort någon annans konto.
  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');
  const { data, error } = await admin.auth.getUser(token);
  if (error || !data.user) {
    return Response.json({ error: 'not_signed_in' }, { status: 401, headers: corsHeaders });
  }

  const { error: deleteError } = await admin.auth.admin.deleteUser(data.user.id);
  if (deleteError) {
    console.error('deleteUser', deleteError.message);
    return Response.json({ error: 'delete_failed' }, { status: 500, headers: corsHeaders });
  }

  return Response.json({ ok: true }, { headers: corsHeaders });
});
