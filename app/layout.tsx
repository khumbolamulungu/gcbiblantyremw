import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default: "GCBI Blantyre – Great Commission Bible Institute",
    template: "%s | GCBI Blantyre",
  },
  description:
    "GCBI Blantyre – Great Commission Bible Institute in Mpemba, Chadzunda, Blantyre, Malawi. A discipleship program built around God’s Word.",
  icons: { icon: "/images/logo.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <Header />
        <main className="mx-auto max-w-5xl px-3.5 pb-12 sm:px-5">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
