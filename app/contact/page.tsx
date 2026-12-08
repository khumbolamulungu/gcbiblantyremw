import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <h2>Contact Us</h2>
      <p className="text-muted">
        {site.name}
        <br />
        {site.address[0]}, {site.address[1]}
      </p>

      <div className="card-grid">
        <div className="card">
          <h3>Facebook</h3>
          <p className="my-0 text-[.9rem]">
            <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer">
              {site.facebookName}
            </a>
          </p>
        </div>
        <div className="card">
          <h3>Email</h3>
          <p className="my-0 text-[.9rem]">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <div className="card">
          <h3>WhatsApp</h3>
          <p className="my-0 text-[.9rem]">
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">
              {site.whatsappDisplay}
            </a>
          </p>
        </div>
      </div>

      <h2>Send a Message</h2>
      <ContactForm />
    </>
  );
}
