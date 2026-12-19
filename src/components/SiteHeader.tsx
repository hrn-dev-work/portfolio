import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { SiteTabs } from "@/components/SiteTabs";

export function SiteHeader() {
  return (
    <header className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
      <SiteTabs />
      <LanguageSwitcher />
    </header>
  );
}
