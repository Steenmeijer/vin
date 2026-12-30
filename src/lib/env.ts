/**
 * Public runtime config. EXPO_PUBLIC_* values are embedded in the app bundle and
 * are PUBLIC: never put secret or service-role keys here.
 * Keep static `process.env.EXPO_PUBLIC_X` access — Expo only inlines that form.
 */
function required(name: string, value: string | undefined): string {
  if (!value) throw new Error(`Missing ${name}. Copy .env.example to .env.local.`);
  return value;
}

export const env = {
  supabaseUrl: required('EXPO_PUBLIC_SUPABASE_URL', process.env.EXPO_PUBLIC_SUPABASE_URL),
  supabaseKey: required(
    'EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
    process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  ),
};

if (env.supabaseKey.startsWith('sb_secret_')) {
  throw new Error('A Supabase secret key must never ship in the app.');
}
