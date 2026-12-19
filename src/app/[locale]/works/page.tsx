import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { SiteHeader } from "@/components/SiteHeader";
import { WorksCta } from "@/components/works/WorksCta";
import { WorksGallery } from "@/components/works/WorksGallery";
import { WorksIntro } from "@/components/works/WorksIntro";
import { WorksProcess } from "@/components/works/WorksProcess";
import { routing } from "@/i18n/routing";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Works" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    openGraph: {
      title: t("metaTitle"),
      description: t("metaDescription"),
      url: `${siteUrl}/${locale}/works`,
      locale: locale === "ja" ? "ja_JP" : "en_US",
      type: "website"
    },
    twitter: {
      card: "summary",
      title: t("metaTitle"),
      description: t("metaDescription")
    },
    alternates: {
      canonical: `${siteUrl}/${locale}/works`,
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, `${siteUrl}/${l}/works`])
      )
    }
  };
}

export default async function WorksPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl cursor-default px-4 py-8 sm:px-6 md:px-10 md:py-16">
      <SiteHeader />
      <WorksIntro />
      <section aria-label="Works" className="mb-6 sm:mb-8">
        <WorksGallery />
      </section>
      <WorksProcess />
      <WorksCta />
    </main>
  );
}
