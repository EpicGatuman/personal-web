"use client";

import { profile } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  const year = 2026;
  return (
    <footer className="relative px-6 sm:px-10 py-10 border-t border-line">
      <div className="mx-auto max-w-[1400px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[12px] text-mute">
        <span>© {year} {profile.name}</span>
        <span>{t.footer.built}</span>
      </div>
    </footer>
  );
}
