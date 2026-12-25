export type SiteNavIcon =
  | "book"
  | "target"
  | "mic"
  | "compass"
  | "chart"
  | "chat"
  | "spark";

export interface SiteNavItem {
  label: string;
  href: string;
  description?: string;
}

export interface SiteNavColumn {
  title: string;
  intro?: string;
  icon: SiteNavIcon;
  items: SiteNavItem[];
}

export interface SiteNavGroup {
  label: string;
  href: string;
  columns: SiteNavColumn[];
  footer?: {
    label: string;
    href: string;
  };
}

export const siteNavGroups: SiteNavGroup[] = [
  {
    label: "Learn German",
    href: "/",
    columns: [
      {
        title: "Courses",
        intro: "A1, A2, and the B1 pilot",
        icon: "book",
        items: [
          { label: "A1 Course", href: "/#level-a1" },
          { label: "A2 Course", href: "/#level-a2" },
          { label: "B1 Pilot Unit", href: "/#level-b1" },
          { label: "Full course map", href: "/" },
        ],
      },
      {
        title: "Exam Preparation",
        intro: "Goethe practice with timers",
        icon: "target",
        items: [
          { label: "Goethe A1 Prep", href: "/exam" },
          { label: "Goethe A2 Prep", href: "/exam/a2" },
          { label: "A1 Lesen", href: "/exam/lesen" },
          { label: "A1 Hören", href: "/exam/hoeren" },
          { label: "A1 Schreiben", href: "/exam/schreiben" },
          { label: "A1 Sprechen", href: "/exam/sprechen" },
        ],
      },
      {
        title: "Practice",
        intro: "Speaking, words, and games",
        icon: "mic",
        items: [
          { label: "Speaking Practice", href: "/practice" },
          { label: "Vocabulary Review", href: "/review" },
          { label: "Vocabulary Test A1", href: "/vocabulary" },
          { label: "Vocabulary Test A2", href: "/vocabulary/a2" },
          { label: "Sentence Construction", href: "/sentence-construction" },
          { label: "Games", href: "/games" },
        ],
      },
      {
        title: "Find Your Level",
        intro: "Placement and progress",
        icon: "compass",
        items: [
          {
            label: "Placement Test",
            href: "/placement",
            description: "Find your starting level in minutes.",
          },
          {
            label: "Dashboard",
            href: "/dashboard",
            description: "Progress, weak topics, goals, and notes.",
          },
          { label: "Search", href: "/search" },
          { label: "Word Lists", href: "/resources/word-categories" },
          { label: "Survival Phrases", href: "/survival" },
          { label: "Culture", href: "/culture" },
          { label: "Did You Know?", href: "/facts" },
        ],
      },
    ],
    footer: { label: "Browse all A1 to B1 lessons", href: "/" },
  },
  {
    label: "Tools & Guides",
    href: "/tools",
    columns: [
      {
        title: "Study tools",
        intro: "Track and plan your learning",
        icon: "chart",
        items: [
          { label: "Dashboard", href: "/dashboard" },
          { label: "Placement Test", href: "/placement" },
          { label: "Search", href: "/search" },
          { label: "Vocabulary Review", href: "/review" },
          { label: "Word Lists", href: "/resources/word-categories" },
        ],
      },
      {
        title: "Everyday German",
        intro: "Phrases for everyday life",
        icon: "chat",
        items: [
          { label: "Survival Phrases", href: "/survival" },
          { label: "Sentence Construction", href: "/sentence-construction" },
          { label: "Culture", href: "/culture" },
          { label: "Did You Know?", href: "/facts" },
          { label: "Games", href: "/games" },
        ],
      },
      {
        title: "Practice & account",
        intro: "Quick drills and cloud sync",
        icon: "spark",
        items: [
          { label: "Vocabulary Test A1", href: "/vocabulary" },
          { label: "Vocabulary Test A2", href: "/vocabulary/a2" },
          { label: "Speaking Practice", href: "/practice" },
          { label: "Account & sync", href: "/account" },
        ],
      },
    ],
    footer: { label: "Open Tools & Guides hub", href: "/tools" },
  },
];
