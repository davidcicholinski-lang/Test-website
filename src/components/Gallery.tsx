import Image from "next/image";
import type { GalleryImage } from "@/sanity/lib/types";
import { urlForImage } from "@/sanity/lib/image";
import { fallbackGallery } from "@/sanity/lib/fallback-data";
import WaveDivider from "./WaveDivider";

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const items =
    images.length > 0
      ? images.map((img) => ({
          key: img._id,
          src: urlForImage(img.image)?.width(800).height(800).url() ?? "",
          alt: img.alt,
        }))
      : fallbackGallery.map((img) => ({ key: img._id, src: img.url, alt: img.alt }));

  return (
    <section id="galerie" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <h2 className="font-display text-3xl font-semibold text-seeblau sm:text-4xl">
          Galerie
        </h2>
        <WaveDivider className="mt-3 text-kupferrost" />
        <p className="mt-4 text-kieselgrau">
          Platzhalterbilder — werden vor Go-Live durch echte Fotos aus dem Salon ersetzt.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
        {items.map((item, i) => (
          <div
            key={item.key}
            className={`relative aspect-square overflow-hidden rounded-lg ${
              i === 0 ? "col-span-2 row-span-2 sm:col-span-1" : ""
            }`}
          >
            {item.src && (
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover"
                sizes="(min-width: 640px) 33vw, 50vw"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
