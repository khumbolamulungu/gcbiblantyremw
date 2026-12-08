import type { Metadata } from "next";
import Image from "next/image";
import { cohorts } from "@/lib/data";

export const metadata: Metadata = { title: "Alumni" };

export default function AlumniPage() {
  return (
    <>
      <h2>Our Alumni</h2>
      <p>Meet the graduates of GCBI Blantyre, cohort by cohort.</p>

      {cohorts.map((cohort) => (
        <section key={cohort.title}>
          <h3>{cohort.title}</h3>
          <figure className="m-0 my-3 overflow-hidden rounded-xl border border-line bg-surface">
            <Image
              src={cohort.photo.src}
              alt={cohort.photo.alt}
              width={cohort.photo.width}
              height={cohort.photo.height}
              sizes="(min-width: 1024px) 960px, 100vw"
              className="block h-auto w-full"
            />
            <figcaption className="px-3.5 py-2.5 text-sm text-muted">{cohort.photo.caption}</figcaption>
          </figure>

          <h3>Alumni of the {cohort.title}</h3>
          <ul className="m-0 mt-3 grid list-none gap-x-4 gap-y-2 p-0 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
            {cohort.names.map((name) => (
              <li key={name} className="rounded-md border border-line bg-surface px-3.5 py-2.5">
                {name}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
