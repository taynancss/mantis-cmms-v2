import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://lndtkoqordacjmblxvkz.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Ety7nMf1s6nejSti9mdjBA_UIPbDhK5';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storageKey: 'mantis_auth'
    }
  }
);