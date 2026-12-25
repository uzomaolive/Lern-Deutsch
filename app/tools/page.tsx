import type { Metadata } from "next";
import Link from "next/link";
import { siteNavGroups } from "@/lib/navigation/site-nav";

export const metadata: Metadata = {
  title: "Tools & Guides",
};

export default function ToolsPage() {
  const tools = siteNavGroups.find((group) => group.href === "/tools");
  if (!tools) return null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-stone-900">
        Tools & Guides
      </h1>
      <p className="mt-2 max-w-2xl text-stone-600">
        Practice tools, progress pages, everyday German references, and quick
        links for your learning routine.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {tools.columns.map((column) => (
          <section
            key={column.title}
            className="rounded-xl border border-stone-200 bg-white p-5"
          >
            <h2 className="text-lg font-semibold text-stone-900">
              {column.title}
            </h2>
            <ul className="mt-3 space-y-2">
              {column.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-lg border border-stone-200 px-4 py-3 transition-colors hover:border-amber-500 hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                  >
                    <span className="block text-sm font-semibold text-stone-900">
                      {item.label}
                    </span>
                    {item.description ? (
                      <span className="mt-0.5 block text-xs text-stone-500">
                        {item.description}
                      </span>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="mt-8 rounded-xl border border-stone-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-stone-900">Account</h2>
        <p className="mt-1 text-sm text-stone-600">
          Sign in to sync your exercises, vocabulary reviews, notes, streak, and
          goals across devices.
        </p>
        <Link
          href="/account"
          className="mt-3 inline-block rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          Open account and sync
        </Link>
      </section>
    </div>
  );
}
