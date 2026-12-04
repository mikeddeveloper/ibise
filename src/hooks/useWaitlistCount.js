import { useEffect, useState } from "react";

// Polls the public `waitlist_signup_count` RPC for a live headcount. That
// function only ever returns a number — never row data — so this is safe
// to call from the browser even though the table itself is insert-only.
// Returns null until the first successful fetch, so callers can hide the
// UI gracefully if Supabase isn't configured yet.
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const POLL_INTERVAL = 15000;

export function useWaitlistCount() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return;

    let cancelled = false;

    async function fetchCount() {
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/waitlist_signup_count`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          },
          body: "{}",
        });
        if (!res.ok) return;
        const value = await res.json();
        if (!cancelled) setCount(Number(value));
      } catch {
        // Supabase unreachable — leave count as-is, UI just hides itself.
      }
    }

    fetchCount();
    const id = setInterval(fetchCount, POLL_INTERVAL);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return count;
}
