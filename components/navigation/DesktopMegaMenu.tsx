import Link from "next/link";
import { siteNavGroups } from "@/lib/navigation/site-nav";
import { ChevronDown, NavIcon } from "./NavIcons";

export function DesktopMegaMenu() {
  return (
    <nav
      aria-label="Main"
      className="hidden flex-1 items-center gap-1 px-2 xl:flex"
    >
      {siteNavGroups.map((group) => (
        <div key={group.label} className="group relative">
          <Link
            href={group.href}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-amber-50 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            {group.label}
            <ChevronDown />
          </Link>
          <div className="invisible absolute left-0 top-full z-50 translate-y-1 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
            <div
              className={`overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xl ${
                group.columns.length > 3
                  ? "w-[min(920px,calc(100vw-2rem))]"
                  : "w-[min(760px,calc(100vw-2rem))]"
              }`}
            >
              <div className="h-1 w-full bg-amber-500" aria-hidden="true" />
              <div
                className={`grid ${
                  group.columns.length > 3 ? "grid-cols-4" : "grid-cols-3"
                }`}
              >
                {group.columns.map((column, columnIndex) => (
                  <div
                    key={column.title}
                    className={`px-5 py-5 ${
                      columnIndex > 0 ? "border-l border-stone-200" : ""
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                        <NavIcon icon={column.icon} />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-700">
                          {column.title}
                        </p>
                        {column.intro ? (
                          <p className="mt-0.5 text-[11px] leading-4 text-stone-500">
                            {column.intro}
                          </p>
                        ) : null}
                      </div>
                    </div>
                    <ul className="mt-3 space-y-0.5">
                      {column.items.map((item) => (
                        <li key={`${item.href}-${item.label}`}>
                          <Link
                            href={item.href}
                            className="-mx-1 block rounded-lg px-2 py-1.5 text-sm text-stone-700 transition-colors hover:bg-amber-50 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                          >
                            <span className="block leading-5">
                              {item.label}
                            </span>
                            {item.description ? (
                              <span className="mt-0.5 block text-xs leading-4 text-stone-500">
                                {item.description}
                              </span>
                            ) : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {group.footer ? (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 bg-stone-50 px-5 py-3">
                  <Link
                    href={group.footer.href}
                    className="inline-flex items-center gap-1 text-sm font-medium text-amber-700 hover:text-amber-900"
                  >
                    {group.footer.label}
                    <span aria-hidden="true">→</span>
                  </Link>
                  <span className="text-xs text-stone-500">
                    Learn at your own pace
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ))}
    </nav>
  );
}
