import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qgcjrszarsywlicivgkf.supabase.co";

const supabaseAnonKey = "sb_publishable_kujQjtZKIj_pr8w9EJfXoQ_F47XChgM";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);