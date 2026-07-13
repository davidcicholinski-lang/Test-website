import type { Service, ServiceCategory } from "@/sanity/lib/types";
import WaveDivider from "./WaveDivider";

const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  damen: "Damen",
  herren: "Herren",
  farbe: "Farbe & Balayage",
  pflege: "Pflege & Styling",
};

const CATEGORY_ORDER: ServiceCategory[] = ["damen", "herren", "farbe", "pflege"];

export default function Services({ services }: { services: Service[] }) {
  const grouped = CATEGORY_ORDER.map((category) => ({
    category,
    items: services.filter((s) => s.category === category),
  })).filter((group) => group.items.length > 0);

  return (
    <section id="leistungen" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <h2 className="font-display text-3xl font-semibold text-seeblau sm:text-4xl">
          Leistungen &amp; Preise
        </h2>
        <WaveDivider className="mt-3 text-kupferrost" />
        <p className="mt-4 text-kieselgrau">
          Alle Preise sind Richtwerte (Platzhalter) und abhängig von Haarlänge und Aufwand.
          Genaue Preise nennen wir Ihnen gerne bei der Beratung.
        </p>
      </div>

      <div className="grid gap-10 sm:grid-cols-2">
        {grouped.map((group) => (
          <div key={group.category}>
            <h3 className="font-display mb-4 text-xl font-semibold text-seeglanz">
              {CATEGORY_LABELS[group.category]}
            </h3>
            <ul className="flex flex-col gap-3">
              {group.items.map((service) => (
                <li
                  key={service._id}
                  className="flex items-baseline justify-between gap-4 border-b border-kieselgrau/20 pb-3"
                >
                  <div>
                    <p className="font-medium text-seeblau">{service.title}</p>
                    {service.description && (
                      <p className="text-sm text-kieselgrau">{service.description}</p>
                    )}
                  </div>
                  <span className="font-display shrink-0 whitespace-nowrap text-lg font-semibold text-kupferrost">
                    {service.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
