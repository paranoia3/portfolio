import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Literata } from "next/font/google";
import type { Content } from "@/content/types";

// Казахские буквы в имени (ғ, қ, ә) есть только в cyrillic-ext
const sans = IBM_Plex_Sans({ variable: "--font-plex", subsets: ["latin", "cyrillic", "cyrillic-ext"], weight: ["400", "500", "600"] });
const mono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin", "cyrillic", "cyrillic-ext"], weight: ["400", "500"] });
const serif = Literata({ variable: "--font-literata", subsets: ["latin", "cyrillic", "cyrillic-ext"], weight: ["400", "500"] });

// Русская версия живёт на «/», английская — на «/en»: у каждой свой корневой layout,
// чтобы <html lang> совпадал с языком страницы.
const paths: Record<string, string> = { ru: "/", en: "/en" };

// Картинку превью Next.js берёт из opengraph-image.png рядом со страницей
export function pageMetadata(c: Content): Metadata {
  return {
    metadataBase: new URL("https://yerkegali.vercel.app"),
    title: c.meta.title,
    description: c.meta.description,
    alternates: { canonical: paths[c.lang], languages: paths },
    openGraph: {
      type: "website",
      locale: c.lang === "ru" ? "ru_RU" : "en_US",
      url: paths[c.lang],
      title: c.meta.title,
      description: c.meta.description,
    },
    twitter: { card: "summary_large_image" },
  };
}

export function RootHtml({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <body className={`${sans.variable} ${mono.variable} ${serif.variable}`}>{children}</body>
    </html>
  );
}
