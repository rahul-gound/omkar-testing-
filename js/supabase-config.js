// Supabase configuration
// ⚠️  IMPORTANT: Replace the placeholder values below with your real Supabase
//     project credentials BEFORE deploying. Never commit real credentials to
//     source control — add this file to .gitignore once you have filled it in,
//     or load the values via your hosting platform's environment/secret manager.
//
// Find your credentials in the Supabase dashboard:
//   Settings > API > Project URL  and  anon/public key

const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
