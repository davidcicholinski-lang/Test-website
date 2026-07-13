import type { SiteSettings, Testimonial } from "@/sanity/lib/types";
import WaveDivider from "./WaveDivider";

function Stars({ rating }: { rating: number }) {
  return (
    <span aria-hidden="true" className="text-kupferrost">
      {"★".repeat(rating)}
      <span className="text-kieselgrau/40">{"★".repeat(5 - rating)}</span>
    </span>
  );
}

export default function Testimonials({
  testimonials,
  settings,
}: {
  testimonials: Testimonial[];
  settings: SiteSettings;
}) {
  return (
    <section id="bewertungen" className="bg-seeblau py-20 text-nebelweiss">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Das sagen unsere Kund:innen
          </h2>
          <WaveDivider className="mt-3 text-kupferrost" />
          {settings.googleRating && settings.googleReviewCount && (
            <p className="mt-4 text-nebelweiss/80">
              <span className="font-semibold text-nebelweiss">
                {settings.googleRating.toFixed(1)} ★
              </span>{" "}
              Durchschnitt aus {settings.googleReviewCount} Google-Bewertungen
              {settings.googleMapsUrl && (
                <>
                  {" — "}
                  <a
                    href={settings.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-kupferrost"
                  >
                    alle Bewertungen ansehen
                  </a>
                </>
              )}
            </p>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote
              key={t._id}
              className="rounded-xl bg-nebelweiss/5 p-6 backdrop-blur-sm ring-1 ring-nebelweiss/10"
            >
              <Stars rating={t.rating} />
              <p className="mt-3 text-nebelweiss/90">&bdquo;{t.text}&ldquo;</p>
              <footer className="mt-4 text-sm font-medium text-nebelweiss/70">
                — {t.name}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
