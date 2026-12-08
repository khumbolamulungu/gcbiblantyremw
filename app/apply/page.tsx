import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Apply" };

export default function ApplyPage() {
  return (
    <>
      <h2>Apply</h2>
      <p>
        We invite you to prayerfully consider joining GCBI Blantyre. To apply, get in touch with us and
        we will guide you through the process.
      </p>
      <Link href="/contact" className="btn">
        Contact Us to Apply
      </Link>
    </>
  );
}
