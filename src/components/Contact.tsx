import type { SiteSettings } from "@/sanity/lib/types";
import WaveDivider from "./WaveDivider";

export default function Contact({ settings }: { settings: SiteSettings }) {
  const telHref = settings.phone ? `tel:${settings.phone.replace(/\s/g, "")}` : undefined;
  const waHref = settings.whatsapp
    ? `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
        "Hallo, ich möchte gerne einen Termin bei Friseur Hanne anfragen."
      )}`
    : undefined;
  const mailHref = settings.email
    ? `mailto:${settings.email}?subject=${encodeURIComponent("Terminanfrage")}`
    : undefined;

  return (
    <section id="kontakt" className="bg-muschelweiss py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-seeblau sm:text-4xl">
            Termin anfragen
          </h2>
          <WaveDivider className="mt-3 text-kupferrost" />
          <p className="mt-4 text-kieselgrau">
            Am schnellsten erreichen Sie uns telefonisch oder per WhatsApp. Sie können uns
            aber auch gerne über das Formular schreiben — wir melden uns zeitnah zurück.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            {telHref && (
              <a
                href={telHref}
                className="flex items-center justify-center gap-2 rounded-full bg-kupferrost px-6 py-3 text-base font-semibold text-nebelweiss hover:bg-kupferrost/90 transition-colors"
              >
                📞 {settings.phone} anrufen
              </a>
            )}
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border-2 border-seeglanz px-6 py-3 text-base font-semibold text-seeglanz hover:bg-seeglanz hover:text-nebelweiss transition-colors"
              >
                💬 Per WhatsApp schreiben
              </a>
            )}
            {mailHref && (
              <a
                href={mailHref}
                className="text-center text-sm font-medium text-seeglanz underline underline-offset-2 hover:text-kupferrost"
              >
                Oder per E-Mail: {settings.email}
              </a>
            )}
          </div>

          <form
            className="flex flex-col gap-4"
            action={mailHref ?? "#"}
            method="post"
            encType="text/plain"
          >
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium text-seeblau">
                Name
              </label>
              <input
                id="name"
                name="Name"
                type="text"
                required
                className="w-full rounded-md border border-kieselgrau/30 bg-nebelweiss px-4 py-2.5 text-seeblau focus:border-kupferrost focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="phone" className="mb-1 block text-sm font-medium text-seeblau">
                Telefon
              </label>
              <input
                id="phone"
                name="Telefon"
                type="tel"
                className="w-full rounded-md border border-kieselgrau/30 bg-nebelweiss px-4 py-2.5 text-seeblau focus:border-kupferrost focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium text-seeblau">
                Ihr Terminwunsch
              </label>
              <textarea
                id="message"
                name="Nachricht"
                rows={4}
                required
                className="w-full rounded-md border border-kieselgrau/30 bg-nebelweiss px-4 py-2.5 text-seeblau focus:border-kupferrost focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-seeblau px-6 py-3 text-base font-semibold text-nebelweiss hover:bg-seeblau/90 transition-colors"
            >
              Anfrage senden
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
