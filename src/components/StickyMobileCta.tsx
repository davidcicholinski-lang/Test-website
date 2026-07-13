import type { SiteSettings } from "@/sanity/lib/types";

export default function StickyMobileCta({ settings }: { settings: SiteSettings }) {
  const telHref = settings.phone ? `tel:${settings.phone.replace(/\s/g, "")}` : undefined;

  if (!telHref) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-px bg-kieselgrau/20 shadow-[0_-2px_10px_rgba(0,0,0,0.08)] md:hidden">
      <a
        href={telHref}
        className="flex-1 bg-seeblau py-3 text-center text-sm font-semibold text-nebelweiss"
      >
        📞 Anrufen
      </a>
      <a
        href="#kontakt"
        className="flex-1 bg-kupferrost py-3 text-center text-sm font-semibold text-nebelweiss"
      >
        Termin anfragen
      </a>
    </div>
  );
}
