import { Mail } from "lucide-react";
import { useTranslations } from "next-intl";

import { contactInfo } from "@/domain/portfolio";

export function WorksCta() {
  const t = useTranslations("Works.cta");
  const href =
    `mailto:${contactInfo.email}` +
    `?subject=${encodeURIComponent(t("mailSubject"))}` +
    `&body=${encodeURIComponent(t("mailBody"))}`;

  return (
    <section
      aria-labelledby="works-cta-heading"
      className="mb-8 rounded-2xl border border-sky-500/40 bg-gradient-to-br from-sky-900/50 via-slate-900/80 to-slate-900/80 p-6 text-center shadow-lg shadow-slate-950/40 sm:p-8"
    >
      <h2
        id="works-cta-heading"
        className="text-xl font-semibold text-white sm:text-2xl"
      >
        {t("heading")}
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300">
        {t("body")}
      </p>
      <a
        href={href}
        className="mt-6 inline-flex select-none items-center justify-center gap-2 rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 no-underline transition hover:bg-sky-400"
      >
        <Mail className="h-4 w-4" aria-hidden />
        {t("button")}
      </a>
      <p className="mt-3 text-xs text-slate-400">{contactInfo.email}</p>
    </section>
  );
}
