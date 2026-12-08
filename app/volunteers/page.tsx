import type { Metadata } from "next";
import VolunteerCard from "@/components/VolunteerCard";
import { volunteers } from "@/lib/data";

export const metadata: Metadata = { title: "Volunteers" };

export default function VolunteersPage() {
  return (
    <>
      <h2>Our Volunteers</h2>
      <p className="text-muted">GCBI Blantyre is served by a dedicated team of volunteers.</p>
      <div className="card-grid">
        {volunteers.map((v) => (
          <VolunteerCard key={v.name} volunteer={v} />
        ))}
      </div>
    </>
  );
}
