"use client";

import Link from "next/link";
import type { LevelId } from "@/content/schema";
import { useProgress } from "@/components/progress/ProgressProvider";
import { useMounted } from "@/hooks/useMounted";
import { EXERCISE_COMPLETED_THRESHOLD } from "@/lib/progress/scoring";
import {
  EXAM_SKILLS,
  readinessScore,
  skillLabel,
  type ExamSkill,
} from "@/lib/exam/skills";

export interface ExamPaperSummary {
  id: string;
  title: string;
  summary: string;
  keys: string[];
}

interface ExamHubProps {
  skillKeys: Record<ExamSkill, string[]>;
  papers: ExamPaperSummary[];
  level?: LevelId;
}

const LEVEL_COPY: Partial<
  Record<
    LevelId,
    {
      label: string;
      skills: Record<ExamSkill, { blurb: string; href: string; action: string }>;
      more: { href: string; label: string }[];
    }
  >
> = {
  a1: {
    label: "Goethe-Zertifikat A1",
    skills: {
      lesen: {
        blurb: "Zwei Texte und fünf Schilder pro Test, im Originalformat.",
        href: "/exam/lesen",
        action: "Lesen üben",
      },
      hoeren: {
        blurb: "Fünfzehn Hörtexte pro Test, mit sofortiger Auswertung.",
        href: "/exam/hoeren",
        action: "Hören üben",
      },
      schreiben: {
        blurb: "Formular und kurze Mitteilung, mit Musterlösung und Rubrik.",
        href: "/exam/schreiben",
        action: "Schreiben üben",
      },
      sprechen: {
        blurb: "Drei Teile, Timer, Aufnahme und Rückmeldung zu vier Kriterien.",
        href: "/exam/sprechen",
        action: "Sprechen üben",
      },
    },
    more: [
      { href: "/practice", label: "Freies Sprechen mit Thema ziehen" },
      {
        href: "/l/a1/exam-prep/goethe-a1-schreiben-30-uebungen",
        label: "Schreibaufgaben mit Musterlösungen",
      },
      {
        href: "/l/a1/exam-prep/goethe-a1-sprechen-30-uebungen",
        label: "Sprechübungen mit Sätzen",
      },
      {
        href: "/l/a1/exam-prep/goethe-a1-hoeren",
        label: "Komplette Hörprüfung",
      },
      {
        href: "/l/a1/grammatik-kompakt-3/reflexive-verben-a1",
        label: "Grammatik: reflexive Verben",
      },
    ],
  },
  a2: {
    label: "Goethe-Zertifikat A2",
    skills: {
      lesen: {
        blurb: "Drei Texte und Anzeigen pro Test, mit sofortiger Auswertung.",
        href: "/exam/a2/lesen",
        action: "Lesen üben",
      },
      hoeren: {
        blurb: "Fünfzehn Hörtexte pro Test, mit sofortiger Auswertung.",
        href: "/exam/a2/hoeren",
        action: "Hören üben",
      },
      schreiben: {
        blurb: "SMS und halbformeller Brief, mit Musterlösung und Rubrik.",
        href: "/exam/a2/schreiben",
        action: "Schreiben üben",
      },
      sprechen: {
        blurb: "Drei Teile, Timer, Aufnahme und Rückmeldung zu vier Kriterien.",
        href: "/exam/a2/sprechen",
        action: "Sprechen üben",
      },
    },
    more: [
      { href: "/practice", label: "Freies Sprechen mit Thema ziehen" },
      {
        href: "/l/a2/a2-grammatik/halbformeller-brief",
        label: "Halbformeller Brief mit Musterlösung",
      },
      {
        href: "/l/a2/a2-grammatik/sms-schreiben",
        label: "SMS schreiben üben",
      },
      {
        href: "/l/a2/a2-grammatik/gemeinsam-planen",
        label: "Gemeinsam planen",
      },
      {
        href: "/l/a2/a2-grammatik/dialoge",
        label: "10 authentische Dialoge",
      },
    ],
  },
};

function percent(done: number, total: number): number {
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

export function ExamHub({ skillKeys, papers, level = "a1" }: ExamHubProps) {
  const { state } = useProgress();
  const mounted = useMounted();
  const copy = LEVEL_COPY[level] ?? LEVEL_COPY.a1;
  if (!copy) return null;

  const done = (keys: string[]) =>
    mounted
      ? keys.filter(
          (key) =>
            (state.exercises[key]?.best ?? 0) >= EXERCISE_COMPLETED_THRESHOLD,
        ).length
      : 0;

  const progress = Object.fromEntries(
    EXAM_SKILLS.map((skill) => {
      const keys = skillKeys[skill];
      const completed = done(keys);
      return [
        skill,
        { done: completed, total: keys.length, percent: percent(completed, keys.length) },
      ];
    }),
  ) as Record<ExamSkill, { done: number; total: number; percent: number }>;

  const readiness = mounted ? readinessScore(progress) : 0;
  const ready = EXAM_SKILLS.every((skill) => progress[skill].percent >= 60);
  const weakest = EXAM_SKILLS.reduce((current, skill) =>
    progress[skill].percent < progress[current].percent ? skill : current,
  );
  const strongest = EXAM_SKILLS.reduce((current, skill) =>
    progress[skill].percent > progress[current].percent ? skill : current,
  );

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-amber-200 bg-amber-50 p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          {copy.label}
        </p>
        <div className="mt-1 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-amber-950">
              Prüfungstraining
            </h1>
            <p className="mt-2 max-w-2xl text-amber-900">
              Üben Sie alle vier Prüfungsteile einzeln, mit Timer und
              Auswertung. Jede Aufgabe gibt sofort Feedback und zählt für Ihren
              Fortschritt.
            </p>
          </div>
          <div className="text-right">
            <p className="text-4xl font-bold text-amber-950">{readiness}%</p>
            <p className="text-xs font-medium uppercase tracking-wide text-amber-700">
              Prüfungsreife
            </p>
          </div>
        </div>
        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-amber-200">
          <div
            className="h-full rounded-full bg-amber-600 transition-all"
            style={{ width: `${readiness}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-amber-900">
          {ready
            ? "Alle vier Teile sind über 60 Prozent. Sie sind auf einem guten Weg."
            : "Ziel: 60 Prozent in jedem Teil. Der Wert ist der Durchschnitt der vier Teile."}
        </p>
        {mounted ? (
          <p className="mt-2 text-sm text-amber-900">
            {progress[strongest].done === 0
              ? "Fangen Sie mit einem Teil an. Jede Aufgabe zählt für die Prüfungsreife."
              : `Am stärksten: ${skillLabel(strongest)} (${progress[strongest].percent}%). Die meiste Übung braucht noch ${skillLabel(weakest)} (${progress[weakest].percent}%).`}
          </p>
        ) : null}
      </section>

      <section aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="text-2xl font-bold text-stone-900">
          Die vier Prüfungsteile
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {EXAM_SKILLS.map((skill) => {
            const skillCopy = copy.skills[skill];
            const value = progress[skill];
            return (
              <div
                key={skill}
                className="rounded-xl border border-stone-200 bg-white p-5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-lg font-semibold text-stone-900">
                    {skillLabel(skill)}
                  </h3>
                  <span className="text-sm font-medium text-stone-500">
                    {mounted ? `${value.done}/${value.total}` : "…"}
                  </span>
                </div>
                <p className="mt-1 text-sm text-stone-600">{skillCopy.blurb}</p>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-stone-200">
                  <div
                    className="h-full rounded-full bg-amber-500"
                    style={{ width: `${mounted ? value.percent : 0}%` }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="text-xs text-stone-500">
                    {mounted ? `${value.percent}% geschafft` : ""}
                  </span>
                  <Link
                    href={skillCopy.href}
                    className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-stone-950 transition-colors hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                  >
                    {skillCopy.action}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="papers-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="papers-heading" className="text-2xl font-bold text-stone-900">
            Komplette Modellprüfungen
          </h2>
          <p className="text-sm text-stone-500">
            Alle vier Teile in einer Prüfung
          </p>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {papers.map((paper) => {
            const completed = done(paper.keys);
            const value = percent(completed, paper.keys.length);
            return (
              <Link
                key={paper.id}
                href={`/l/${level}/exam-prep/${paper.id}`}
                className="rounded-xl border border-stone-200 bg-white p-4 transition-colors hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-sm font-semibold text-stone-900">
                    {paper.title}
                  </h3>
                  <span className="text-xs text-stone-500">
                    {mounted ? `${value}%` : ""}
                  </span>
                </div>
                <p className="mt-1 text-xs text-stone-600">{paper.summary}</p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
                  <div
                    className="h-full rounded-full bg-amber-500"
                    style={{ width: `${mounted ? value : 0}%` }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border border-stone-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-stone-900">
          Noch mehr Training
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {copy.more.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
