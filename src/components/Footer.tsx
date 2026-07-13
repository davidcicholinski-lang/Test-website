import type { SiteSettings } from "@/sanity/lib/types";

export default function Footer({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-seeblau py-10 text-nebelweiss/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-base font-semibold text-nebelweiss">
            {settings.title}
          </p>
          {settings.address && (
            <p>
              {settings.address.street}, {settings.address.zip} {settings.address.city}
            </p>
          )}
          {settings.phone && <p>{settings.phone}</p>}
        </div>

        {settings.socialLinks && settings.socialLinks.length > 0 && (
          <div className="flex gap-4">
            {settings.socialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-kupferrost"
              >
                {link.platform}
              </a>
            ))}
          </div>
        )}

        <p>
          © {year} {settings.title} · Website-Inhalte über Sanity CMS pflegbar
        </p>
      </div>
    </footer>
  );
}
