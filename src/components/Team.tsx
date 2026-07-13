import Image from "next/image";
import type { TeamMember } from "@/sanity/lib/types";
import { urlForImage } from "@/sanity/lib/image";
import WaveDivider from "./WaveDivider";

const PLACEHOLDER_PHOTOS = [
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80",
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80",
];

export default function Team({ team }: { team: TeamMember[] }) {
  return (
    <section id="team" className="bg-muschelweiss py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-seeblau sm:text-4xl">
            Unser Team
          </h2>
          <WaveDivider className="mt-3 text-kupferrost" />
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => {
            const image = urlForImage(member.photo)?.width(600).height(600).url();
            const src = image ?? PLACEHOLDER_PHOTOS[i % PLACEHOLDER_PHOTOS.length];
            return (
              <div key={member._id} className="flex flex-col items-center text-center">
                <div className="relative mb-4 h-40 w-40 overflow-hidden rounded-full ring-2 ring-kupferrost/40">
                  <Image
                    src={src}
                    alt={member.photo?.alt || `Platzhalter-Foto von ${member.name}`}
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
                <h3 className="font-display text-lg font-semibold text-seeblau">
                  {member.name}
                </h3>
                {member.role && (
                  <p className="text-sm font-medium text-seeglanz">{member.role}</p>
                )}
                {member.bio && (
                  <p className="mt-2 max-w-xs text-sm text-kieselgrau">{member.bio}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
