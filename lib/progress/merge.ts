import type {
  DailyActivity,
  ExerciseRecord,
  ProgressState,
  ReviewRecord,
  VocabRecord,
} from "./store";

export type MergePreference = "local" | "remote";

function uniqueSorted(...lists: string[][]): string[] {
  return [...new Set(lists.flat())].sort((a, b) => a.localeCompare(b));
}

function mergeExercise(
  local: ExerciseRecord | undefined,
  remote: ExerciseRecord | undefined,
  prefer: MergePreference,
): ExerciseRecord | undefined {
  if (!local) return remote;
  if (!remote) return local;

  const best = Math.max(local.best, remote.best);
  const attempts = Math.max(local.attempts, remote.attempts);
  let source: ExerciseRecord;
  if (local.best !== remote.best) {
    source = local.best > remote.best ? local : remote;
  } else if (local.attempts !== remote.attempts) {
    source = local.attempts > remote.attempts ? local : remote;
  } else {
    source = prefer === "local" ? local : remote;
  }
  const answer = source.answer ?? local.answer ?? remote.answer;
  return {
    best,
    attempts,
    ...(answer !== undefined ? { answer } : {}),
  };
}

function mergeVocab(
  local: VocabRecord | undefined,
  remote: VocabRecord | undefined,
): VocabRecord | undefined {
  if (!local) return remote;
  if (!remote) return local;
  return {
    correct: Math.max(local.correct, remote.correct),
    known: local.known || remote.known,
  };
}

function mergeReview(
  local: ReviewRecord | undefined,
  remote: ReviewRecord | undefined,
  prefer: MergePreference,
): ReviewRecord | undefined {
  if (!local) return remote;
  if (!remote) return local;

  const localDay = local.lastReviewed ?? "";
  const remoteDay = remote.lastReviewed ?? "";
  if (localDay !== remoteDay) return localDay > remoteDay ? local : remote;
  if (local.intervalDays !== remote.intervalDays) {
    return local.intervalDays > remote.intervalDays ? local : remote;
  }
  if (local.correct !== remote.correct) {
    return local.correct > remote.correct ? local : remote;
  }
  return prefer === "local" ? local : remote;
}

function mergeDailyActivity(
  local: Record<string, DailyActivity>,
  remote: Record<string, DailyActivity>,
): Record<string, DailyActivity> {
  const days = new Set([...Object.keys(local), ...Object.keys(remote)]);
  return Object.fromEntries(
    [...days].sort().map((day) => {
      const a = local[day];
      const b = remote[day];
      return [
        day,
        {
          exercises: Math.max(a?.exercises ?? 0, b?.exercises ?? 0),
          reviews: Math.max(a?.reviews ?? 0, b?.reviews ?? 0),
        },
      ];
    }),
  );
}

/**
 * Merge two progress snapshots without losing work from either device.
 * Counts use the higher value to avoid double-counting the same activity,
 * sets are combined, and conflicts use deterministic preferences.
 */
export function mergeProgressStates(
  local: ProgressState,
  remote: ProgressState,
  prefer: MergePreference = "remote",
): ProgressState {
  const exerciseKeys = new Set([
    ...Object.keys(local.exercises),
    ...Object.keys(remote.exercises),
  ]);
  const exercises = Object.fromEntries(
    [...exerciseKeys].map((key) => [
      key,
      mergeExercise(local.exercises[key], remote.exercises[key], prefer),
    ]),
  ) as Record<string, ExerciseRecord>;

  const vocabKeys = new Set([
    ...Object.keys(local.vocab),
    ...Object.keys(remote.vocab),
  ]);
  const vocab = Object.fromEntries(
    [...vocabKeys].map((key) => [
      key,
      mergeVocab(local.vocab[key], remote.vocab[key]),
    ]),
  ) as Record<string, VocabRecord>;

  const reviewKeys = new Set([
    ...Object.keys(local.review),
    ...Object.keys(remote.review),
  ]);
  const review = Object.fromEntries(
    [...reviewKeys].map((key) => [
      key,
      mergeReview(local.review[key], remote.review[key], prefer),
    ]),
  ) as Record<string, ReviewRecord>;

  const noteKeys = new Set([
    ...Object.keys(local.notes),
    ...Object.keys(remote.notes),
  ]);
  const notes: Record<string, string> = {};
  for (const key of noteKeys) {
    const localNote = local.notes[key];
    const remoteNote = remote.notes[key];
    const selected =
      localNote === undefined
        ? remoteNote
        : remoteNote === undefined
          ? localNote
          : prefer === "local"
            ? localNote
            : remoteNote;
    if (selected !== undefined) notes[key] = selected;
  }

  let lastActiveDay = local.lastActiveDay;
  let streak = local.streak;
  if (remote.lastActiveDay && (!lastActiveDay || remote.lastActiveDay > lastActiveDay)) {
    lastActiveDay = remote.lastActiveDay;
    streak = remote.streak;
  } else if (local.lastActiveDay === remote.lastActiveDay) {
    streak = Math.max(local.streak, remote.streak);
  }

  const dailyGoal =
    local.dailyGoal === 10 && remote.dailyGoal !== 10
      ? remote.dailyGoal
      : remote.dailyGoal === 10 && local.dailyGoal !== 10
        ? local.dailyGoal
        : prefer === "local"
          ? local.dailyGoal
          : remote.dailyGoal;

  const placementLevel =
    prefer === "local"
      ? (local.placementLevel ?? remote.placementLevel)
      : (remote.placementLevel ?? local.placementLevel);

  return {
    exercises,
    vocab,
    lastActiveDay,
    streak,
    seenFlashcards: uniqueSorted(local.seenFlashcards, remote.seenFlashcards),
    favorites: uniqueSorted(local.favorites, remote.favorites),
    difficult: uniqueSorted(local.difficult, remote.difficult),
    review,
    notes,
    dailyGoal,
    dailyActivity: mergeDailyActivity(local.dailyActivity, remote.dailyActivity),
    placementLevel,
  };
}
