const SUPABASE_URL = 'https://csuscghrtkyclqbdzorr.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_rtzVd6orhNX1HW02NYODgw_L4hMLTv6';

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);
