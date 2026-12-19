"use client";

import { BriefcaseBusiness, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";

const tabs = [
  { href: "/", key: "profile", icon: UserRound },
  { href: "/works", key: "works", icon: BriefcaseBusiness }
] as const;

export function SiteTabs() {
  const t = useTranslations("Tabs");
  const pathname = usePathname();

  return (
    <nav aria-label={t("label")}>
      <ul className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900/70 p-1 shadow-sm shadow-slate-950/40 backdrop-blur-sm">
        {tabs.map(({ href, key, icon: Icon }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={key}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "inline-flex select-none items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition sm:px-4",
                  isActive
                    ? "bg-sky-500 text-slate-950"
                    : "text-slate-300 hover:bg-slate-800 hover:text-sky-200"
                ].join(" ")}
              >
                <Icon className="h-4 w-4" strokeWidth={2} aria-hidden />
                {t(key)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
