import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Serif, Outfit, Syne } from "next/font/google";
import { Providers } from "@/components/providers";
import { profile } from "@/data/portfolio";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const description =
  "Technical Lead in Bengaluru. I design and ship multi-tenant SaaS — CRM, PRM, HRMS, commerce, and marketing — with Laravel, Vue.js, and AWS.";

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — Technical Lead`,
    template: `%s — ${profile.name}`,
  },
  description,
  authors: [{ name: profile.name }],
  keywords: [
    "Pathan Dastagiri Khan",
    "Technical Lead",
    "Laravel",
    "Vue.js",
    "AWS",
    "Multi-tenant SaaS",
    "CRM",
    "PRM",
    "Bengaluru",
  ],
  openGraph: {
    title: `${profile.name} — Technical Lead`,
    description,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Technical Lead`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f1ea",
  colorScheme: "light dark",
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  telephone: "+91-9014352209",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressCountry: "IN",
  },
  alumniOf: "Jawaharlal Nehru Technological University, Anantapur",
  knowsAbout: ["Laravel", "Vue.js", "AWS", "Multi-tenant SaaS", "CRM", "PRM"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${syne.variable} ${instrument.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
