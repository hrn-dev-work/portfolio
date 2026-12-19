import { useTranslations } from "next-intl";

const statKeys = ["works", "tests", "years"] as const;

export function WorksIntro() {
  const t = useTranslations("Works");

  return (
    <section
      aria-labelledby="works-heading"
      className="section-card mb-6 sm:mb-8"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-sky-300 sm:text-sm">
        {t("eyebrow")}
      </p>
      <h1
        id="works-heading"
        className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl"
      >
        {t("heading")}
      </h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
        {t("lead")}
      </p>
      <dl className="mt-6 grid grid-cols-3 gap-3 sm:max-w-xl">
        {statKeys.map((key) => (
          <div
            key={key}
            className="flex flex-col rounded-xl border border-slate-800 bg-slate-950/50 px-3 py-3 text-center sm:px-4"
          >
            <dt className="order-2 mt-1 text-[11px] leading-4 text-slate-400 sm:text-xs">
              {t(`stats.${key}.label`)}
            </dt>
            <dd className="order-1 text-2xl font-semibold text-white sm:text-3xl">
              {t(`stats.${key}.value`)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
