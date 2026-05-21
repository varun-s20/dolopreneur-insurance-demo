import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

// Single-family system. Bricolage Grotesque is variable across opsz / wght / wdth
// — display vs body hierarchy comes from those axes, not a second family.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: "variable",
  axes: ["opsz", "wdth"],
});

const SITE_URL = "https://lumencover.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Lumen Cover — Insurance that reads itself.",
    template: "%s · Lumen Cover",
  },
  description:
    "Lumen Cover is the AI-assisted policy and claims platform that translates every clause into plain English and follows every claim from filed to paid.",
  keywords: [
    "insurance",
    "policy review",
    "claims tracking",
    "insurtech",
    "AI insurance",
    "coverage gaps",
    "renewal reminders",
  ],
  authors: [{ name: "Lumen Cover" }],
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Lumen Cover",
    title: "Lumen Cover — Insurance that reads itself.",
    description:
      "AI-assisted policy and claims platform for individuals, families, and brokers.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumen Cover — Insurance that reads itself.",
    description:
      "AI-assisted policy and claims platform for individuals, families, and brokers.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FBF8F1",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={bricolage.variable} style={{ ["--font-sans" as string]: "var(--font-display)" }}>
      <body className="bg-[var(--color-bg)] text-[var(--color-ink)] antialiased">
        {children}
        {/* For the developer reading the console. Hi. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{console.log("%cLumen Cover","color:#C56A4A;font-family:'Bricolage Grotesque',sans-serif;font-size:18px;font-weight:600;letter-spacing:-0.025em");console.log("%cBuilt with restraint. Re-skinnable in one file: src/content/home.ts","color:#6B5C50;font-size:11px");}catch(e){}`,
          }}
        />
        {/* JSON-LD: Organization + Product */}
        {/* JSON-LD: Organization + Product */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  name: "Lumen Cover",
                  url: SITE_URL,
                  logo: `${SITE_URL}/logo.svg`,
                  sameAs: [
                    "https://twitter.com/lumencover",
                    "https://www.linkedin.com/company/lumencover",
                  ],
                },
                {
                  "@type": "Product",
                  name: "Lumen Cover",
                  description:
                    "AI-assisted policy and claims platform for individuals, families, and brokers.",
                  brand: { "@type": "Brand", name: "Lumen Cover" },
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
