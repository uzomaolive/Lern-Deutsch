import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  configured: true,
  client: null as unknown,
}));

vi.mock("@/lib/auth/supabase", () => ({
  isCloudSyncConfigured: () => mocks.configured,
  getSupabaseClient: () => mocks.client,
  getAccountRedirectUrl: () => "https://example.test/Lern-Deutsch/account",
}));

import { AuthProvider, useAuth } from "./AuthProvider";

function Probe() {
  const { loading, user, signIn, signUp, signInWithGoogle, signOut } = useAuth();
  return (
    <div>
      <p data-testid="state">
        {loading ? "loading" : user ? `user:${user.email}` : "signed-out"}
      </p>
      <button
        type="button"
        onClick={() => void signIn("learner@example.com", "secret1")}
      >
        Do sign in
      </button>
      <button
        type="button"
        onClick={() => void signUp("new@example.com", "secret1")}
      >
        Do sign up
      </button>
      <button type="button" onClick={() => void signInWithGoogle()}>
        Do Google
      </button>
      <button type="button" onClick={() => void signOut()}>
        Do sign out
      </button>
    </div>
  );
}

function fakeClient() {
  return {
    auth: {
      getSession: vi.fn().mockResolvedValue({
        data: { session: { user: { id: "u1", email: "learner@example.com" } } },
      }),
      onAuthStateChange: vi.fn(() => ({
        data: { subscription: { unsubscribe: vi.fn() } },
      })),
      signInWithPassword: vi.fn().mockResolvedValue({ error: null }),
      signUp: vi.fn().mockResolvedValue({
        data: { user: { id: "u2" }, session: null },
        error: null,
      }),
      signInWithOAuth: vi.fn().mockResolvedValue({ error: null }),
      signOut: vi.fn().mockResolvedValue({ error: null }),
    },
  };
}

describe("AuthProvider", () => {
  beforeEach(() => {
    mocks.configured = true;
    mocks.client = fakeClient();
  });

  it("loads the existing session and exposes the user", async () => {
    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );
    await waitFor(() =>
      expect(screen.getByTestId("state")).toHaveTextContent(
        "user:learner@example.com",
      ),
    );
  });

  it("calls Supabase sign-in, sign-up redirect, and sign-out", async () => {
    const client = mocks.client as ReturnType<typeof fakeClient>;
    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );
    await waitFor(() =>
      expect(screen.getByTestId("state")).toHaveTextContent("user:"),
    );

    await userEvent.click(screen.getByRole("button", { name: "Do sign in" }));
    expect(client.auth.signInWithPassword).toHaveBeenCalledWith({
      email: "learner@example.com",
      password: "secret1",
    });

    await userEvent.click(screen.getByRole("button", { name: "Do sign up" }));
    expect(client.auth.signUp).toHaveBeenCalledWith({
      email: "new@example.com",
      password: "secret1",
      options: { emailRedirectTo: "https://example.test/Lern-Deutsch/account" },
    });

    await userEvent.click(screen.getByRole("button", { name: "Do Google" }));
    expect(client.auth.signInWithOAuth).toHaveBeenCalledWith({
      provider: "google",
      options: {
        redirectTo: "https://example.test/Lern-Deutsch/account",
        queryParams: { prompt: "select_account" },
      },
    });

    await userEvent.click(screen.getByRole("button", { name: "Do sign out" }));
    expect(client.auth.signOut).toHaveBeenCalled();
  });

  it("does not configure cloud auth when Supabase env is absent", () => {
    mocks.configured = false;
    mocks.client = null;
    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );
    expect(screen.getByTestId("state")).toHaveTextContent("signed-out");
  });
});
