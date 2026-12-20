import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/data/site";
import { Analytics } from "@/components/Analytics";

const title = `${site.founder} | ${site.role} - ${site.name}`;
const description =
  "AI solution architecture, proof-of-concept research, data platforms, and secure AI infrastructure portfolio by Ali Murtadho.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: "/images/logo-web.svg",
    shortcut: "/images/logo-web.svg",
    apple: "/images/logo-transparent.png"
  },
  openGraph: {
    title,
    description,
    url: site.url,
    siteName: site.name,
    images: [
      {
        url: "/images/logo-transparent.png",
        width: 1400,
        height: 1400,
        alt: "BangAl Labs logo"
      }
    ],
    locale: "en_ID",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/logo-transparent.png"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics measurementId={process.env.NEXT_PUBLIC_GA_ID} />
      </body>
    </html>
  );
}
