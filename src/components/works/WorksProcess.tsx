import { ClipboardList, FlaskConical, PackageCheck } from "lucide-react";
import { useTranslations } from "next-intl";

const icons = [ClipboardList, FlaskConical, PackageCheck];

export function WorksProcess() {
  const t = useTranslations("Works.process");
  const steps = t.raw("steps") as { title: string; body: string }[];

  return (
    <section
      aria-labelledby="process-heading"
      className="section-card mb-6 sm:mb-8"
    >
      <div className="mb-5 flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between">
        <h2 id="process-heading" className="text-2xl font-semibold text-white">
          {t("heading")}
        </h2>
        <span className="text-sm text-slate-400">{t("tagline")}</span>
      </div>
      <ol className="grid gap-4 md:grid-cols-3">
        {steps.map((step, i) => {
          const Icon = icons[i] ?? ClipboardList;
          return (
            <li
              key={step.title}
              className="rounded-xl border border-slate-800 bg-slate-900/90 p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-500 text-sm font-semibold text-slate-950">
                  {i + 1}
                </span>
                <Icon className="h-4 w-4 text-sky-300" aria-hidden />
                <h3 className="text-base font-semibold text-slate-100">
                  {step.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-300">{step.body}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
