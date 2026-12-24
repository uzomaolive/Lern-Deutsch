import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const authMock = vi.hoisted(() => ({
  value: {} as Record<string, unknown>,
}));
const progressMock = vi.hoisted(() => ({
  value: {} as Record<string, unknown>,
}));

vi.mock("@/components/auth/AuthProvider", () => ({
  useAuth: () => authMock.value,
}));
vi.mock("@/components/progress/ProgressProvider", () => ({
  useProgress: () => progressMock.value,
}));

import { AccountView } from "./AccountView";

function signedOut(configured = true) {
  return {
    configured,
    loading: false,
    user: null,
    signIn: vi.fn().mockResolvedValue({}),
    signUp: vi.fn().mockResolvedValue({}),
    signInWithGoogle: vi.fn().mockResolvedValue({}),
    signOut: vi.fn().mockResolvedValue({}),
  };
}

function signedIn() {
  return {
    configured: true,
    loading: false,
    user: { id: "user-1", email: "learner@example.com" },
    signIn: vi.fn(),
    signUp: vi.fn(),
    signInWithGoogle: vi.fn().mockResolvedValue({}),
    signOut: vi.fn().mockResolvedValue({}),
  };
}

function progress(overrides: Record<string, unknown> = {}) {
  return {
    syncStatus: "synced",
    syncError: null,
    lastSyncedAt: "2026-12-24T10:00:00.000Z",
    syncNow: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}

describe("AccountView", () => {
  beforeEach(() => {
    authMock.value = signedOut();
    progressMock.value = progress();
  });

  it("explains setup when cloud sync is not configured", () => {
    authMock.value = signedOut(false);
    render(<AccountView />);
    expect(screen.getByText("Cloud sync is not configured")).toBeInTheDocument();
    expect(screen.getByText(/NEXT_PUBLIC_SUPABASE_URL/)).toBeInTheDocument();
  });

  it("signs in with email and password", async () => {
    const auth = signedOut();
    authMock.value = auth;
    render(<AccountView />);

    await userEvent.type(screen.getByLabelText("Email"), "learner@example.com");
    await userEvent.type(screen.getByLabelText("Password"), "secret1");
    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));

    expect(auth.signIn).toHaveBeenCalledWith("learner@example.com", "secret1");
    expect(await screen.findByRole("status")).toHaveTextContent(/Signed in/);
  });

  it("starts Google sign-in and shows provider errors", async () => {
    const auth = signedOut();
    auth.signInWithGoogle.mockResolvedValue({
      error: "This sign-in provider is not enabled yet.",
    });
    authMock.value = auth;
    render(<AccountView />);

    await userEvent.click(
      screen.getByRole("button", { name: "Continue with Google" }),
    );
    expect(auth.signInWithGoogle).toHaveBeenCalled();
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "This sign-in provider is not enabled yet.",
    );
  });

  it("shows an error returned by Supabase", async () => {
    const auth = signedOut();
    auth.signIn.mockResolvedValue({ error: "Email or password is incorrect." });
    authMock.value = auth;
    render(<AccountView />);

    await userEvent.type(screen.getByLabelText("Email"), "learner@example.com");
    await userEvent.type(screen.getByLabelText("Password"), "wrong-password");
    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Email or password is incorrect.",
    );
  });

  it("creates an account and shows the confirmation message", async () => {
    const auth = signedOut();
    auth.signUp.mockResolvedValue({
      message: "Account created. Check your email for a confirmation link, then sign in.",
    });
    authMock.value = auth;
    render(<AccountView />);

    await userEvent.click(screen.getByRole("tab", { name: "Create account" }));
    await userEvent.type(screen.getByLabelText("Email"), "new@example.com");
    await userEvent.type(screen.getByLabelText("Password"), "secret1");
    await userEvent.click(screen.getByRole("button", { name: "Create account" }));

    expect(auth.signUp).toHaveBeenCalledWith("new@example.com", "secret1");
    expect(await screen.findByRole("status")).toHaveTextContent(
      /Check your email/,
    );
  });

  it("shows account and sync controls when signed in", async () => {
    const auth = signedIn();
    const prog = progress();
    authMock.value = auth;
    progressMock.value = prog;
    render(<AccountView />);

    expect(screen.getByText("learner@example.com")).toBeInTheDocument();
    expect(screen.getByText("Progress synced")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Sync now" }));
    expect(prog.syncNow).toHaveBeenCalled();

    await userEvent.click(screen.getByRole("button", { name: "Sign out" }));
    await waitFor(() => expect(auth.signOut).toHaveBeenCalled());
    expect(prog.syncNow).toHaveBeenCalled();
  });
});
