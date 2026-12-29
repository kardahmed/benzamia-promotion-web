import type { Metadata } from "next";
import { Inter, Montserrat, Caveat, Fraunces } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteChrome } from "@/components/site-chrome";
import { JsonLd } from "@/components/json-ld";
import { TagManager, TagManagerNoScript } from "@/components/analytics/tag-manager";
import { ClickTracking } from "@/components/analytics/click-tracking";
import { EngagementTracking } from "@/components/analytics/engagement-tracking";
import { MetaPixel } from "@/components/analytics/meta-pixel";
import { ConsentBanner } from "@/components/analytics/consent-banner";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
  organizationJsonLd,
  webSiteJsonLd,
} from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-montserrat",
  display: "swap",
});
const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-caveat",
  display: "swap",
});
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Appartements neufs à Chlef`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: DEFAULT_KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "real estate",
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: "website",
    locale: SITE_LOCALE,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Appartements neufs à Chlef`,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Appartements neufs à Chlef`,
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${montserrat.variable} ${caveat.variable} ${fraunces.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <TagManager />
        <TagManagerNoScript />
        <JsonLd data={[organizationJsonLd(), webSiteJsonLd()]} />
        <SiteChrome>
          <SiteHeader />
        </SiteChrome>
        {children}
        <SiteChrome>
          <SiteFooter />
        </SiteChrome>
        <ClickTracking />
        <EngagementTracking />
        <MetaPixel />
        <ConsentBanner />
      </body>
    </html>
  );
}
