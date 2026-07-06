import type { Metadata } from "next";
import { Orbitron, Space_Grotesk, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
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

export const metadata: Metadata = {
  title: {
    default: "IA Tech — Automatización con Propósito",
    template: "%s | IA Tech",
  },
  description:
    "Agencia de vanguardia en automatización de procesos, implementación de IA local y desarrollo de software robusto para PyMEs y profesionales.",
  keywords: [
    "automatización",
    "IA local",
    "Ollama",
    "n8n",
    "Next.js",
    "desarrollo software",
    "inteligencia artificial",
  ],
  openGraph: {
    type: "website",
    siteName: "IA Tech",
    title: "IA Tech — Automatización con Propósito",
    description:
      "Transformamos infraestructura manual en sistemas autónomos.",
  },
  twitter: {
    card: "summary_large_image",
    title: "IA Tech — Automatización con Propósito",
  },
  robots: {
    index: process.env.NODE_ENV === "production",
    follow: process.env.NODE_ENV === "production",
  },
};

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

  return (
    <html
      lang={locale}
      className={`${orbitron.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a href="#main-content" className="skip-nav">
          Saltar al contenido
        </a>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
