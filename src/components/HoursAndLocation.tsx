import type { SiteSettings } from "@/sanity/lib/types";
import WaveDivider from "./WaveDivider";

export default function HoursAndLocation({ settings }: { settings: SiteSettings }) {
  const address = settings.address;
  const query = address
    ? encodeURIComponent(
        `${address.street}, ${address.zip} ${address.city}`
      )
    : "";

  return (
    <section id="anfahrt" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <h2 className="font-display text-3xl font-semibold text-seeblau sm:text-4xl">
          Öffnungszeiten &amp; Anfahrt
        </h2>
        <WaveDivider className="mt-3 text-kupferrost" />
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="font-display mb-4 text-xl font-semibold text-seeglanz">
            Öffnungszeiten
          </h3>
          <dl className="flex flex-col gap-3">
            {settings.openingHours?.map((row) => (
              <div
                key={row.days}
                className="flex justify-between border-b border-kieselgrau/20 pb-2"
              >
                <dt className="font-medium text-seeblau">{row.days}</dt>
                <dd className="text-kieselgrau">{row.hours}</dd>
              </div>
            ))}
          </dl>

          <h3 className="font-display mb-4 mt-8 text-xl font-semibold text-seeglanz">
            Adresse
          </h3>
          {address && (
            <address className="not-italic text-kieselgrau">
              {settings.title}
              <br />
              {address.street}
              <br />
              {address.zip} {address.city}
              {address.district && ` – ${address.district}`}
            </address>
          )}
          {settings.phone && (
            <p className="mt-3">
              <a
                href={`tel:${settings.phone.replace(/\s/g, "")}`}
                className="font-semibold text-kupferrost hover:underline"
              >
                {settings.phone}
              </a>
            </p>
          )}
        </div>

        <div className="h-72 overflow-hidden rounded-xl ring-1 ring-kieselgrau/20 md:h-full">
          {query && (
            <iframe
              title={`Anfahrt zu ${settings.title}`}
              src={`https://www.google.com/maps?q=${query}&output=embed`}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
        </div>
      </div>
    </section>
  );
}
