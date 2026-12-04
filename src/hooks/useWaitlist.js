import { useState } from "react";

// Signups are written straight to a Supabase table via its REST API — no
// SDK needed, just the project URL + anon key in .env (see .env.example).
// The anon key is public by design; a Row Level Security policy on the
// table is what should allow inserts while blocking public reads/edits.
//
// Until both are set, submissions are safely stored in localStorage so the
// form is fully testable without a backend.

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const TABLE = "waitlist_signups";
const STORAGE_KEY = "ibise_waitlist_local";

export function useWaitlist() {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  async function submit({ email, role }) {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setError("");

    try {
      if (SUPABASE_URL && SUPABASE_ANON_KEY) {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            Prefer: "return=minimal",
          },
          body: JSON.stringify({ email, role, source: "landing-page" }),
        });
        // 409 = duplicate email (unique constraint) — they're already on
        // the list, so treat it as success rather than an error.
        if (!res.ok && res.status !== 409) throw new Error("Request failed");
      } else {
        const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        if (!existing.some((e) => e.email === email)) {
          existing.push({ email, role, joinedAt: new Date().toISOString() });
          localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
        }
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError("Something went wrong. Please try again in a moment.");
    }
  }

  function reset() {
    setStatus("idle");
    setError("");
  }

  return { status, error, submit, reset };
}
