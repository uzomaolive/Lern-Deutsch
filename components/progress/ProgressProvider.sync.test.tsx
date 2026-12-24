import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  fetchRemoteProgress: vi.fn(),
  saveRemoteProgress: vi.fn(),
  getSupabaseClient: vi.fn(() => ({})),
}));

vi.mock("@/components/auth/AuthProvider", () => ({
  useOptionalAuth: () => ({
    configured: true,
    loading: false,
    user: { id: "user-1", email: "learner@example.com" },
    signIn: vi.fn(),
    signUp: vi.fn(),
    signOut: vi.fn(),
  }),
}));

vi.mock("@/lib/auth/supabase", () => ({
  getSupabaseClient: mocks.getSupabaseClient,
}));

vi.mock("@/lib/sync/progress", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/sync/progress")>();
  return {
    ...actual,
    fetchRemoteProgress: mocks.fetchRemoteProgress,
    saveRemoteProgress: mocks.saveRemoteProgress,
  };
});

import { ProgressProvider, useProgress } from "./ProgressProvider";
import { emptyState } from "@/lib/progress/store";

function Probe() {
  const { state, recordExercise, syncStatus } = useProgress();
  return (
    <div>
      <p data-testid="status">{syncStatus}</p>
      <p data-testid="exercises">{Object.keys(state.exercises).sort().join(",")}</p>
      <button
        type="button"
        onClick={() => recordExercise("lesson:new", 100, { index: 0 })}
      >
        Record
      </button>
    </div>
  );
}

describe("ProgressProvider cloud sync", () => {
  beforeEach(() => {
    localStorage.clear();
    mocks.fetchRemoteProgress.mockReset();
    mocks.saveRemoteProgress.mockReset();
    mocks.getSupabaseClient.mockClear();
  });

  it("merges guest progress with remote data on sign-in and uploads changes", async () => {
    localStorage.setItem(
      "lern-deutsch:progress:v1",
      JSON.stringify({
        ...emptyState(),
        exercises: { "lesson:guest": { best: 80, attempts: 1 } },
      }),
    );
    mocks.fetchRemoteProgress.mockResolvedValue({
      state: {
        ...emptyState(),
        exercises: { "lesson:remote": { best: 100, attempts: 2 } },
      },
      updatedAt: "2026-12-23T10:00:00.000Z",
    });
    mocks.saveRemoteProgress.mockResolvedValue("2026-12-24T10:00:00.000Z");

    render(
      <ProgressProvider>
        <Probe />
      </ProgressProvider>,
    );

    await waitFor(() =>
      expect(screen.getByTestId("status")).toHaveTextContent("synced"),
    );
    expect(screen.getByTestId("exercises")).toHaveTextContent(
      "lesson:guest,lesson:remote",
    );
    expect(mocks.fetchRemoteProgress).toHaveBeenCalledWith({}, "user-1");
    expect(mocks.saveRemoteProgress).toHaveBeenCalledWith(
      {},
      "user-1",
      expect.objectContaining({
        exercises: expect.objectContaining({
          "lesson:guest": { best: 80, attempts: 1 },
          "lesson:remote": { best: 100, attempts: 2 },
        }),
      }),
    );

    mocks.saveRemoteProgress.mockClear();
    fireEvent.click(screen.getByRole("button", { name: "Record" }));
    expect(screen.getByTestId("exercises")).toHaveTextContent("lesson:new");
    await waitFor(
      () => expect(mocks.saveRemoteProgress).toHaveBeenCalled(),
      { timeout: 2000 },
    );
    expect(mocks.saveRemoteProgress).toHaveBeenLastCalledWith(
      {},
      "user-1",
      expect.objectContaining({
        exercises: expect.objectContaining({
          "lesson:new": { best: 100, attempts: 1, answer: { index: 0 } },
        }),
      }),
    );
  });
});
