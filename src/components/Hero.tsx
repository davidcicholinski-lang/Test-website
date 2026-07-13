import Image from "next/image";
import type { SiteSettings } from "@/sanity/lib/types";
import WaveDivider from "./WaveDivider";

export default function Hero({ settings }: { settings: SiteSettings }) {
  const telHref = settings.phone ? `tel:${settings.phone.replace(/\s/g, "")}` : undefined;

  return (
    <section id="top" className="relative overflow-hidden bg-seeblau text-nebelweiss">
      <div className="absolute inset-0">
        {/* Platzhalterbild: vor Go-Live durch ein echtes Foto des Salons/der Inhaberin ersetzen */}
        <Image
          src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=1800&q=80"
          alt="Platzhalter: heller, moderner Friseursalon"
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-24 sm:px-6 sm:py-32">
        <p className="inline-flex items-center gap-2 rounded-full bg-nebelweiss/10 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
          <span aria-hidden="true">★★★★★</span>
          {settings.googleRating?.toFixed(1)} · {settings.googleReviewCount} Google-Bewertungen
        </p>

        <h1 className="font-display max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
          {settings.title}
        </h1>

        {settings.claim && (
          <p className="max-w-xl text-lg text-nebelweiss/90 sm:text-xl">{settings.claim}</p>
        )}

        <WaveDivider className="text-kupferrost" />

        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href="#kontakt"
            className="rounded-full bg-kupferrost px-6 py-3 text-base font-semibold text-nebelweiss hover:bg-kupferrost/90 transition-colors"
          >
            Termin anfragen
          </a>
          {telHref && (
            <a
              href={telHref}
              className="rounded-full border border-nebelweiss/50 px-6 py-3 text-base font-semibold text-nebelweiss hover:bg-nebelweiss/10 transition-colors"
            >
              {settings.phone} anrufen
            </a>
          )}
        </div>

        {settings.address && (
          <p className="pt-4 text-sm text-nebelweiss/80">
            {settings.address.street}, {settings.address.zip} {settings.address.city}
            {settings.address.district ? ` – ${settings.address.district}` : ""}
          </p>
        )}
      </div>
    </section>
  );
}
