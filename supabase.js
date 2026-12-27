const SUPABASE_URL = "https://ytbohatobcjbvrtqfowt.supabase.co/rest/v1/";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_F6WlOwq_C1P44D7NECrRXw_70rhKWss";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);