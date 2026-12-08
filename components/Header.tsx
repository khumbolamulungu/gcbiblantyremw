"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-5 gap-y-1 px-3.5 py-2 sm:px-5 sm:py-3">
        <Link href="/" aria-label="GCBI Blantyre home" className="block">
          <Image
            src="/images/logo.png"
            alt="GCBI Blantyre"
            width={48}
            height={48}
            priority
            className="h-12 w-12"
          />
        </Link>
        <nav
          aria-label="Main"
          className="flex w-full gap-x-5 overflow-x-auto md:w-auto md:overflow-visible"
        >
          {nav.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap border-b-2 py-2 text-[.95rem] font-semibold ${
                  active ? "border-accent text-accent" : "border-transparent text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
