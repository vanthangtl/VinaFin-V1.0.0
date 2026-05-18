import { createBrowserClient } from "@supabase/ssr";

/**
 * Supabase client dùng phía Browser (Client Components).
 * Gọi hàm này bên trong Client Component, không phải module scope.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
