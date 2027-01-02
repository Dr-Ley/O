"use client";

import { FormEvent, useEffect, useState } from "react";
import type { Destination } from "@/types";

type SessionState = {
  signedIn: boolean;
  hasAccount: boolean;
  setupRequired?: boolean;
  message?: string;
};

async function readJson(response: Response) {
  const payload = (await response.json().catch(() => ({}))) as { message?: string; setupRequired?: boolean };
  return { response, payload };
}

export function DestinationAdminPanel() {
  const [session, setSession] = useState<SessionState | null>(null);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loadingList, setLoadingList] = useState(false);

  useEffect(() => {
    void refreshSession();
  }, []);

  async function refreshSession() {
    const { response, payload } = await readJson(await fetch("/api/admin/session"));
    if (!response.ok) {
      setSession({ signedIn: false, hasAccount: false, setupRequired: payload.setupRequired, message: payload.message });
      return;
    }
    const next = payload as SessionState;
    setSession(next);
    if (next.signedIn) await refreshList();
  }

  async function refreshList() {
    setLoadingList(true);
    const { response, payload } = await readJson(await fetch("/api/admin/destinations"));
    setLoadingList(false);
    if (!response.ok) {
      setMessage(payload.message ?? "The destination list could not be loaded.");
      return;
    }
    setDestinations((payload as { destinations?: Destination[] }).destinations ?? []);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setMessage("");
    const mode = session?.hasAccount ? "sign-in" : "register";
    const { response, payload } = await readJson(
      await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, mode }),
      }),
    );
    if (!response.ok) {
      setMessage(payload.message ?? "Sign-in failed.");
      return;
    }
    setPassword("");
    await refreshSession();
  }

  async function signOut() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setDestinations([]);
    setSession({ signedIn: false, hasAccount: true });
  }

  async function toggle(destination: Destination) {
    const visible = destination.status !== "active";
    const { response, payload } = await readJson(
      await fetch("/api/admin/destinations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: destination.slug, visible }),
      }),
    );
    if (!response.ok) {
      setMessage(payload.message ?? "Visibility could not be updated.");
      return;
    }
    setDestinations((payload as { destinations?: Destination[] }).destinations ?? []);
    setMessage(visible ? `${destination.name} enabled.` : `${destination.name} disabled.`);
  }

  if (!session) return <p className="px-4 py-16 text-center">Loading…</p>;

  if (!session.signedIn) {
    return (
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-16">
        <h1 className="font-display text-5xl">{session.hasAccount ? "Admin sign in" : "Create the admin account"}</h1>
        {session.setupRequired ? (
          <div className="mt-6 rounded-xl bg-white p-5 text-sm leading-relaxed">
            <p>{session.message}</p>
            <button type="button" className="mt-4 block text-forest" onClick={() => void refreshSession()}>
              Reload
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-4 rounded-xl bg-white p-5">
            <label className="block text-sm">
              Username
              <input required autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} className="mt-1 w-full rounded-md border border-sand px-3 py-2" />
            </label>
            <label className="block text-sm">
              Password
              <input required type="password" autoComplete={session.hasAccount ? "current-password" : "new-password"} minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} className="mt-1 w-full rounded-md border border-sand px-3 py-2" />
            </label>
            {message ? <p className="text-sm text-[#8c3a3a]">{message}</p> : null}
            <button type="submit" className="rounded-full bg-forest px-4 py-2 text-sm text-cream">
              {session.hasAccount ? "Sign in" : "Create account and sign in"}
            </button>
          </form>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 py-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-4xl">Destinations</h1>
        <div className="flex items-center gap-4">
          <a href="/admin" className="text-sm text-forest underline">Safaris</a>
          <a href="/admin/accommodations" className="text-sm text-forest underline">Accommodations</a>
          <button type="button" className="text-sm text-forest underline" onClick={() => void signOut()}>Sign out</button>
        </div>
      </div>
      <section className="mt-8 rounded-xl border border-sand bg-white">
        <div className="border-b border-sand px-4 py-4">
          <h2 className="font-display text-3xl">Website visibility</h2>
        </div>
        {loadingList ? <p className="px-4 py-6 text-sm">Loading destinations…</p> : null}
        {message ? <p className="px-4 py-3 text-sm text-forest">{message}</p> : null}
        <ul>
          {destinations.map((destination) => (
            <li key={destination.id} className="flex items-center justify-between gap-4 border-b border-sand px-4 py-4 last:border-b-0">
              <div className="min-w-0">
                <p className="truncate font-medium">{destination.name}</p>
                <p className="text-sm text-charcoal/60">{destination.country} · {destination.status === "active" ? "Enabled" : "Disabled"}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={destination.status === "active"}
                className={`rounded-full px-3 py-1 text-sm ${destination.status === "active" ? "bg-forest text-cream" : "bg-sand text-charcoal"}`}
                onClick={() => void toggle(destination)}
              >
                {destination.status === "active" ? "Enabled" : "Disabled"}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
