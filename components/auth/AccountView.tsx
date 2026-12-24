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
  const { configured, loading, user, signIn, signUp, signInWithGoogle, signOut } = useAuth();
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

  async function handleGoogleSignIn() {
    setError(null);
    setMessage(null);
    setSubmitting(true);
    const result = await signInWithGoogle();
    setSubmitting(false);
    if (result.error) setError(result.error);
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
          <button
            type="button"
            onClick={() => void handleGoogleSignIn()}
            disabled={submitting}
            className="flex w-full items-center justify-center gap-3 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:border-amber-500 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
              <path
                fill="#4285F4"
                d="M21.6 12.23c0-.71-.06-1.4-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.23c1.89-1.74 2.99-4.3 2.99-7.36Z"
              />
              <path
                fill="#34A853"
                d="M12 22c2.7 0 4.96-.9 6.61-2.43l-3.23-2.51c-.9.6-2.04.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.08v2.59A10 10 0 0 0 12 22Z"
              />
              <path
                fill="#FBBC05"
                d="M6.41 13.9A6 6 0 0 1 6.1 12c0-.66.11-1.3.31-1.9V7.51H3.08A10 10 0 0 0 2 12c0 1.61.39 3.14 1.08 4.49l3.33-2.59Z"
              />
              <path
                fill="#EA4335"
                d="M12 5.98c1.47 0 2.79.5 3.83 1.5l2.87-2.87C16.95 2.98 14.7 2 12 2a10 10 0 0 0-8.92 5.51l3.33 2.59C7.2 7.74 9.4 5.98 12 5.98Z"
              />
            </svg>
            Continue with Google
          </button>
          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-stone-200" />
            <span className="text-xs font-medium uppercase tracking-wide text-stone-500">
              or use email
            </span>
            <span className="h-px flex-1 bg-stone-200" />
          </div>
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
