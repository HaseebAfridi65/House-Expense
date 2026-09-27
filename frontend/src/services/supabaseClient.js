import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // eslint-disable-next-line no-console
  console.warn(
    'Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. Set them in frontend/.env before running the app.'
  );
}

// Only the public anon key ever ships to the browser. All privileged
// database access happens server-side in the backend with the service
// role key, never here.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
