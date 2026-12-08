import Image from "next/image";
import Link from "next/link";
import Slider from "@/components/Slider";
import { campusSlides, graduationSlides } from "@/lib/data";

const pillars = [
  { title: "Bible", text: "God’s Word is at the centre of everything we teach." },
  {
    title: "Discipleship",
    text: "Life-on-life mentoring with leaders who walk with students every day.",
  },
  {
    title: "Community",
    text: "Living and serving together with fellow believers and local churches.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="-mx-3.5 mb-8 bg-hero px-3.5 py-10 text-center text-neutral-100 sm:-mx-5 sm:px-5 sm:py-16">
        <Image
          src="/images/logo.png"
          alt="GCBI Blantyre logo"
          width={130}
          height={130}
          priority
          className="mx-auto mb-4 h-[100px] w-[100px] sm:h-[130px] sm:w-[130px]"
        />
        <h1 className="mb-2 text-[clamp(1.8rem,5vw,2.8rem)] font-bold leading-tight">
          One Year. One Book. One Goal.
        </h1>
        <p className="mx-auto mb-6 max-w-xl text-neutral-300">
          Make disciples who make disciples. A discipleship program in Blantyre, Malawi, built around
          God’s Word.
        </p>
        <Link href="/apply" className="btn !bg-white !text-neutral-950">
          Apply Now
        </Link>
      </section>

      <h2>Our Mission</h2>
      <p>
        GCBI Blantyre is a discipleship program designed to build a solid understanding of Scripture
        alongside real experience in discipleship and ministry.
      </p>
      <div className="card-grid">
        {pillars.map((p) => (
          <div key={p.title} className="card">
            <h3>{p.title}</h3>
            <p className="my-0 text-[.9rem] text-muted">{p.text}</p>
          </div>
        ))}
      </div>

      <h2>Graduation Memories</h2>
      <Slider slides={graduationSlides} label="Graduation photos" />

      <h2>Our Campus and Student Life</h2>
      <Slider slides={campusSlides} label="Campus and student life photos" />

      <blockquote className="my-4 border-l-[3px] border-accent px-4 py-2 italic text-muted">
        “Go therefore and make disciples of all nations.” — Matthew 28:19
      </blockquote>
    </>
  );
}
