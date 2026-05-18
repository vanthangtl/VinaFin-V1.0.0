import { redirect } from "next/navigation";

/**
 * Root page – redirect to dashboard.
 * Auth middleware (middleware.ts) handles unauthenticated users
 * by redirecting them to /login before they reach this redirect.
 */
export default function RootPage() {
  redirect("/dashboard");
}
