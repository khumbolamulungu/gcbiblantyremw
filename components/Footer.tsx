import Image from "next/image";
import Link from "next/link";
import { FacebookIcon, MailIcon, WhatsAppIcon } from "./Icons";
import { nav, site } from "@/lib/site";

const socialClass =
  "flex h-[42px] w-[42px] items-center justify-center rounded-full border border-neutral-500 text-white transition-colors hover:bg-white hover:text-neutral-950";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-line bg-hero text-[.9rem] text-neutral-300">
      <div className="mx-auto grid max-w-5xl gap-7 px-5 py-9 text-center md:grid-cols-[1.2fr_1fr_1.2fr] md:text-left">
        <div>
          <Image
            src="/images/logo.png"
            alt="GCBI Blantyre logo"
            width={90}
            height={90}
            className="mx-auto mb-2.5 h-[90px] w-[90px] md:mx-0"
          />
          <p>{site.tagline}</p>
        </div>

        <div>
          <h4 className="mb-2.5 font-semibold text-white">Quick Links</h4>
          <ul className="m-0 list-none p-0">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-0.5 hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-2.5 font-semibold text-white">Find Us</h4>
          <p>
            {site.address[0]}
            <br />
            {site.address[1]}
          </p>
          <div className="mt-3 flex justify-center gap-3 md:justify-start">
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={socialClass}
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Email" className={socialClass}>
              <MailIcon className="h-5 w-5" />
            </a>
            <a
              href={site.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={socialClass}
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-neutral-800 px-5 py-3.5 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
