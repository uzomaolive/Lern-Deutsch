"use client";

import { useState, type FormEvent } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { useProgress } from "@/components/progress/ProgressProvider";

type Mode = "sign-in" | "sign-up";

function syncLabel(status: ReturnType<typeof useProgress>["syncStatus"]): string {
  switch (status) {
    case "loading":
      return "Loading your cloud progress...";
    case "syncing":
      return "Syncing your progress...";
    case "synced":
      return "Progress synced";
    case "error":
      return "Sync needs attention";
    default:
      return "Saved on this device only";
  }
}

export function AccountView() {
  const { configured, loading, user, signIn, signUp, signOut } = useAuth();
  const { syncStatus, syncError, lastSyncedAt, syncNow } = useProgress();
  const [mode, setMode] = useState<Mode>("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setSubmitting(true);
    const result =
      mode === "sign-in"
        ? await signIn(email, password)
        : await signUp(email, password);
    setSubmitting(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    if (result.message) {
      setMessage(result.message);
      return;
    }
    setPassword("");
    if (mode === "sign-in") {
      setMessage("Signed in. Your progress will sync across devices.");
    }
  }

  async function handleSignOut() {
    setError(null);
    setMessage(null);
    setSubmitting(true);
    await syncNow();
    const result = await signOut();
    setSubmitting(false);
    if (result.error) setError(result.error);
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-stone-900">
        Account and cloud sync
      </h1>
      <p className="mt-2 text-stone-600">
        Sign in to keep your exercises, vocabulary reviews, notes, streak, and
        daily goal in sync across your devices while you are logged in.
      </p>

      {!configured ? (
        <section className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
          <h2 className="text-lg font-semibold">Cloud sync is not configured</h2>
          <p className="mt-2 text-sm leading-relaxed">
            This build saves progress in this browser. To turn on accounts and
            cross-device sync, add the Supabase project URL and publishable key
            to the build environment, then run the database setup in{" "}
            <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">
              docs/cloud-sync.md
            </code>
            .
          </p>
          <p className="mt-2 text-sm">
            Required build variables:{" "}
            <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">
              NEXT_PUBLIC_SUPABASE_URL
            </code>{" "}
            and{" "}
            <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">
              NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
            </code>
            .
          </p>
        </section>
      ) : loading ? (
        <p role="status" className="mt-6 text-stone-600">
          Checking your sign-in status...
        </p>
      ) : user ? (
        <section className="mt-6 rounded-xl border border-stone-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-stone-900">Signed in</h2>
          <p className="mt-1 text-sm text-stone-600">
            Account email:{" "}
            <span className="font-medium text-stone-900">{user.email}</span>
          </p>
          <div
            role="status"
            className={`mt-4 rounded-lg border p-4 text-sm ${
              syncStatus === "error"
                ? "border-rose-300 bg-rose-50 text-rose-900"
                : syncStatus === "synced"
                  ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                  : "border-stone-200 bg-stone-50 text-stone-700"
            }`}
          >
            <p className="font-semibold">{syncLabel(syncStatus)}</p>
            {syncError ? <p className="mt-1">{syncError}</p> : null}
            {lastSyncedAt ? (
              <p className="mt-1 text-xs opacity-80">
                Last synced:{" "}
                {new Date(lastSyncedAt).toLocaleString(undefined, {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
            ) : null}
          </div>
          {message ? (
            <p role="status" className="mt-3 text-sm text-emerald-800">
              {message}
            </p>
          ) : null}
          {error ? (
            <p role="alert" className="mt-3 text-sm text-rose-700">
              {error}
            </p>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void syncNow()}
              disabled={syncStatus === "syncing"}
              className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Sync now
            </button>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              disabled={submitting}
              className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-rose-400 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Sign out
            </button>
          </div>
          <p className="mt-4 text-xs text-stone-500">
            Your progress uploads automatically after changes and whenever this
            tab becomes active or returns online.
          </p>
        </section>
      ) : (
        <section className="mt-6 rounded-xl border border-stone-200 bg-white p-5">
          <div className="flex gap-2" role="tablist" aria-label="Account action">
            {(["sign-in", "sign-up"] as const).map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={mode === item}
                onClick={() => {
                  setMode(item);
                  setError(null);
                  setMessage(null);
                }}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  mode === item
                    ? "bg-amber-600 text-stone-950"
                    : "border border-stone-300 bg-white text-stone-700 hover:border-amber-500"
                }`}
              >
                {item === "sign-in" ? "Sign in" : "Create account"}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-stone-600">
            {mode === "sign-in"
              ? "Welcome back. Sign in to load and sync your progress."
              : "Create an account to sync your progress across devices. Existing progress on this device is merged into the account the first time you sign in."}
          </p>
          <form onSubmit={(event) => void handleSubmit(event)} className="mt-4 space-y-4">
            <div>
              <label htmlFor="account-email" className="block text-sm font-medium text-stone-700">
                Email
              </label>
              <input
                id="account-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              />
            </div>
            <div>
              <label htmlFor="account-password" className="block text-sm font-medium text-stone-700">
                Password
              </label>
              <input
                id="account-password"
                type="password"
                autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
                required
                minLength={6}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              />
              <p className="mt-1 text-xs text-stone-500">
                Use at least 6 characters.
              </p>
            </div>
            {error ? (
              <p role="alert" className="text-sm text-rose-700">
                {error}
              </p>
            ) : null}
            {message ? (
              <p role="status" className="text-sm text-emerald-800">
                {message}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting
                ? "Please wait..."
                : mode === "sign-in"
                  ? "Sign in"
                  : "Create account"}
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
