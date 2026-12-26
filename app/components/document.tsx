import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Sans_Arabic } from "next/font/google";
import type { ReactNode } from "react";
import { getContent, type Locale } from "../content";
import "../globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const arabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  display: "swap",
});

// Next.js does not add basePath to alternates, so it is part of the address here.
const siteUrl = `https://elassoulidev.github.io${process.env.BASE_PATH ?? ""}`;
const paths: Record<Locale, string> = { en: "/", ar: "/ar/" };

export function pageMetadata(locale: Locale): Metadata {
  const { title, description, ogLocale, imageAlt } = getContent(locale).meta;
  // Fixed files in public/og: the opengraph-image convention links to a wrong
  // file name when a static export uses route groups.
  const image = { url: `${siteUrl}/og/${locale}.png`, width: 1200, height: 630, alt: imageAlt };
  return {
    metadataBase: new URL("https://elassoulidev.github.io"),
    title,
    description,
    alternates: {
      canonical: siteUrl + paths[locale],
      languages: { en: siteUrl + paths.en, ar: siteUrl + paths.ar, "x-default": siteUrl + paths.en },
    },
    openGraph: { title, description, type: "website", locale: ogLocale, url: siteUrl + paths[locale], images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const pageViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1224" },
  ],
};

// Applies a saved theme before first paint so the page never flashes the wrong colours.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

/** The <html> shell shared by both root layouts. */
export function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      lang={locale}
      dir={getContent(locale).dir}
      className={`${archivo.variable} ${arabic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
