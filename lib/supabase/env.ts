// NEXT_PUBLIC_* values are inlined at build time, so this flag cleanly turns accounts on or off.
export const supabaseConfigured=!!(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
