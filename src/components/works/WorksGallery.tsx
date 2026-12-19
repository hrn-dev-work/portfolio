"use client";

import {
  ArrowUpRight,
  Bot,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  FlaskConical,
  Sparkles,
  X
} from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  workCategories,
  workViews,
  type WorkCategory,
  type WorkView
} from "@/domain/portfolio";

type Filter = "all" | WorkCategory;

const categoryAccent: Record<WorkCategory, string> = {
  web: "border-violet-400/40 bg-violet-500/10 text-violet-200",
  automation: "border-emerald-400/40 bg-emerald-500/10 text-emerald-200",
  wordpress: "border-amber-400/40 bg-amber-500/10 text-amber-200"
};

type Viewer = { work: WorkView; index: number } | null;

export function WorksGallery() {
  const t = useTranslations("Works");
  const [filter, setFilter] = useState<Filter>("all");
  const [viewer, setViewer] = useState<Viewer>(null);

  const visible =
    filter === "all"
      ? workViews
      : workViews.filter((work) => work.category === filter);

  const filters: Filter[] = ["all", ...workCategories];

  return (
    <>
      <div
        role="group"
        aria-label={t("filterLabel")}
        className="mb-5 flex flex-wrap gap-2"
      >
        {filters.map((key) => {
          const count =
            key === "all"
              ? workViews.length
              : workViews.filter((w) => w.category === key).length;
          const isActive = filter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              aria-pressed={isActive}
              className={[
                "select-none rounded-full border px-3.5 py-1.5 text-sm transition",
                isActive
                  ? "border-sky-400 bg-sky-500 font-medium text-slate-950"
                  : "border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:text-white"
              ].join(" ")}
            >
              {t(`filters.${key}`)}
              <span
                className={[
                  "ml-1.5 text-xs",
                  isActive ? "text-slate-900/70" : "text-slate-500"
                ].join(" ")}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {visible.map((work) => (
          <WorkCard
            key={work.key}
            work={work}
            onOpen={(index) => setViewer({ work, index })}
          />
        ))}
      </div>

      <ImageViewer viewer={viewer} onChange={setViewer} />
    </>
  );
}

function WorkCard({
  work,
  onOpen
}: {
  work: WorkView;
  onOpen: (index: number) => void;
}) {
  const t = useTranslations("Works");
  const title = t(`${work.key}.title`);
  const points = t.raw(`${work.key}.points`) as string[];
  const captions = t.raw(`${work.key}.images`) as string[];
  const [cover, ...rest] = work.images;

  return (
    <article
      aria-labelledby={`work-${work.key}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 shadow-lg shadow-slate-950/40 transition hover:border-slate-600"
    >
      {cover ? (
        <button
          type="button"
          onClick={() => onOpen(0)}
          aria-label={t("viewImage", { alt: captions[0] ?? title })}
          className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden border-b border-slate-800 bg-white"
        >
          <Image
            src={cover.src}
            alt={captions[0] ?? title}
            width={cover.width}
            height={cover.height}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-full w-full object-cover object-left-top transition duration-300 group-hover:scale-[1.02]"
          />
          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-md bg-slate-950/80 px-2 py-1 text-xs text-slate-200 opacity-0 transition group-hover:opacity-100">
            <Expand className="h-3.5 w-3.5" aria-hidden />
            {captions[0]}
          </span>
        </button>
      ) : (
        <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 border-b border-slate-800 bg-gradient-to-br from-sky-950 via-slate-900 to-emerald-950 px-6 text-center">
          <Bot className="h-12 w-12 text-sky-300" strokeWidth={1.5} aria-hidden />
          <p className="max-w-xs text-sm leading-6 text-slate-300">
            {t("inProgressNote")}
          </p>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${categoryAccent[work.category]}`}
          >
            {t(`filters.${work.category}`)}
          </span>
          {work.featured ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/40 bg-sky-500/10 px-2.5 py-0.5 text-xs font-medium text-sky-200">
              <Sparkles className="h-3 w-3" aria-hidden />
              {t("featuredBadge")}
            </span>
          ) : null}
          {work.inProgress ? (
            <span className="rounded-full border border-slate-600 px-2.5 py-0.5 text-xs text-slate-400">
              {t("inProgressBadge")}
            </span>
          ) : null}
        </div>

        <h3
          id={`work-${work.key}`}
          className="text-lg font-semibold leading-snug text-white"
        >
          {title}
        </h3>

        <div className="mt-3 rounded-lg border-l-2 border-amber-400/70 bg-amber-500/5 px-3 py-2">
          <p className="text-xs font-medium text-amber-200/90">
            {t("problemLabel")}
          </p>
          <p className="mt-0.5 text-sm leading-6 text-slate-200">
            {t(`${work.key}.problem`)}
          </p>
        </div>

        <p className="mt-4 text-xs font-medium uppercase tracking-wider text-slate-400">
          {t("pointsLabel")}
        </p>
        <ul className="mt-2 space-y-1.5">
          {points.map((point) => (
            <li key={point} className="flex gap-2 text-sm leading-6 text-slate-300">
              <Check
                className="mt-1 h-4 w-4 shrink-0 text-emerald-400"
                aria-hidden
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <p className="mt-4 rounded-lg bg-sky-500/10 px-3 py-2 text-sm font-medium leading-6 text-sky-100">
          <span className="mr-1.5 text-xs text-sky-300">{t("resultLabel")}</span>
          {t(`${work.key}.result`)}
        </p>

        {rest.length > 0 ? (
          <div className="mt-4 flex gap-2">
            {rest.map((image, i) => (
              <button
                key={image.src}
                type="button"
                onClick={() => onOpen(i + 1)}
                aria-label={t("viewImage", { alt: captions[i + 1] ?? title })}
                className="relative h-14 w-20 cursor-zoom-in overflow-hidden rounded-md border border-slate-700 bg-white transition hover:border-sky-400"
              >
                <Image
                  src={image.src}
                  alt=""
                  width={image.width}
                  height={image.height}
                  sizes="80px"
                  className="h-full w-full object-cover object-left-top"
                />
              </button>
            ))}
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {work.stack.map((tech) => (
            <span
              key={tech}
              className="select-none rounded-md border border-slate-700 bg-slate-800/70 px-2 py-0.5 text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex-1" />
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
          {work.tests > 0 ? (
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <FlaskConical className="h-3.5 w-3.5 text-emerald-400" aria-hidden />
              {t("testsLabel", { count: work.tests })}
            </span>
          ) : (
            <span />
          )}
          {work.repoUrl ? (
            <a
              href={work.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-sky-300 underline-offset-4 hover:text-sky-200 hover:underline"
            >
              {t("repoLabel")}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          ) : (
            <span className="text-xs text-slate-500">{t("noRepoNote")}</span>
          )}
        </div>
      </div>
    </article>
  );
}

function ImageViewer({
  viewer,
  onChange
}: {
  viewer: Viewer;
  onChange: (next: Viewer) => void;
}) {
  const t = useTranslations("Works");
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (viewer && !dialog.open) dialog.showModal();
    if (!viewer && dialog.open) dialog.close();
  }, [viewer]);

  const step = useCallback(
    (delta: number) => {
      if (!viewer) return;
      const total = viewer.work.images.length;
      onChange({
        work: viewer.work,
        index: (viewer.index + delta + total) % total
      });
    },
    [viewer, onChange]
  );

  const image = viewer?.work.images[viewer.index];
  const captions = viewer
    ? (t.raw(`${viewer.work.key}.images`) as string[])
    : [];
  const total = viewer?.work.images.length ?? 0;

  return (
    <dialog
      ref={dialogRef}
      onClose={() => onChange(null)}
      onClick={(e) => {
        if (e.target === e.currentTarget) onChange(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="m-auto max-h-[92vh] w-[min(96vw,1200px)] overflow-visible bg-transparent p-0 backdrop:bg-slate-950/85 backdrop:backdrop-blur-sm"
    >
      {viewer && image ? (
        <figure className="flex flex-col items-center gap-3">
          <div className="relative w-full">
            <Image
              src={image.src}
              alt={captions[viewer.index] ?? ""}
              width={image.width}
              height={image.height}
              sizes="96vw"
              className="mx-auto max-h-[80vh] w-auto rounded-lg bg-white object-contain shadow-2xl"
            />
          </div>
          <figcaption className="flex w-full items-center justify-between gap-3 text-sm text-slate-200">
            <span>
              {captions[viewer.index]}
              {total > 1 ? (
                <span className="ml-2 text-slate-500">
                  {viewer.index + 1} / {total}
                </span>
              ) : null}
            </span>
            <span className="flex gap-2">
              {total > 1 ? (
                <>
                  <ViewerButton label={t("prev")} onClick={() => step(-1)}>
                    <ChevronLeft className="h-5 w-5" aria-hidden />
                  </ViewerButton>
                  <ViewerButton label={t("next")} onClick={() => step(1)}>
                    <ChevronRight className="h-5 w-5" aria-hidden />
                  </ViewerButton>
                </>
              ) : null}
              <ViewerButton label={t("close")} onClick={() => onChange(null)}>
                <X className="h-5 w-5" aria-hidden />
              </ViewerButton>
            </span>
          </figcaption>
        </figure>
      ) : null}
    </dialog>
  );
}

function ViewerButton({
  label,
  onClick,
  children
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="rounded-full border border-slate-600 bg-slate-900/90 p-2 text-slate-200 transition hover:border-sky-400 hover:text-white"
    >
      {children}
    </button>
  );
}
