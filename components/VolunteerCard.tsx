import Image from "next/image";
import type { Volunteer } from "@/lib/types";

export default function VolunteerCard({ volunteer }: { volunteer: Volunteer }) {
  return (
    <article className="card">
      <div className="relative mb-3.5 aspect-square w-full overflow-hidden rounded-lg border border-line bg-gradient-to-br from-neutral-950 to-neutral-600">
        {volunteer.photo ? (
          <Image
            src={volunteer.photo}
            alt={volunteer.name}
            fill
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full items-end justify-center pb-[14%] text-4xl font-bold tracking-wider text-white"
          >
            {volunteer.initials}
          </div>
        )}
      </div>
      <h3>{volunteer.name}</h3>
      <p className="my-0 text-[.85rem] font-semibold text-muted">{volunteer.role}</p>
      <p className="mb-0 mt-2 text-[.9rem] text-muted">{volunteer.bio}</p>
    </article>
  );
}
