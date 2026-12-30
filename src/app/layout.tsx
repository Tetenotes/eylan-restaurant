
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Eylan | A contemporary dining experience",
    template: "%s | Eylan",
  },
  description: siteConfig.description,
  applicationName: "Eylan",
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: "Eylan",
    title: "Eylan | A contemporary dining experience",
    description: siteConfig.description,
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Eylan restaurant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eylan | A contemporary dining experience",
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171914",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const restaurantSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Eylan",
    url: siteConfig.url,
    description: siteConfig.description,
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(restaurantSchema),
          }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
