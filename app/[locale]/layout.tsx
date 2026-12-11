import type { Metadata } from "next";
import { Orbitron, Space_Grotesk, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { CONTACT_EMAIL, SITE_URL } from "@/lib/contact";
import "../globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t("title");
  const description = t("description");
  const isProduction = process.env.NODE_ENV === "production";

  const images = [{ url: `/og-${locale}.png`, width: 1200, height: 630, alt: title }];

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { es: "/es", en: "/en", "x-default": "/es" },
    },
    openGraph: {
      type: "website",
      siteName: "IATech",
      url: `/${locale}`,
      title,
      description,
      locale: locale === "es" ? "es_AR" : "en_US",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
    robots: { index: isProduction, follow: isProduction },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "common" });

  const tMeta = await getTranslations({ locale, namespace: "meta" });
  const tServices = await getTranslations({ locale, namespace: "services" });
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "IATech",
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        description: tMeta("description"),
        email: CONTACT_EMAIL,
        makesOffer: ["automation", "software", "consulting", "security", "products"].map(
          (id) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: tServices(`${id}.title`),
              description: tServices(`${id}.desc`),
            },
          })
        ),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "IATech",
        url: SITE_URL,
        inLanguage: locale,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <html
      lang={locale}
      className={`${orbitron.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <a href="#main-content" className="skip-nav">
          {t("skip")}
        </a>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
