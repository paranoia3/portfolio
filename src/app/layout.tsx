import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Literata } from "next/font/google";
import { ru } from "@/content/ru";
import "./globals.css";

// Казахские буквы в имени (ғ, қ, ә) есть только в cyrillic-ext
const sans = IBM_Plex_Sans({ variable: "--font-plex", subsets: ["latin", "cyrillic", "cyrillic-ext"], weight: ["400", "500", "600"] });
const mono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin", "cyrillic", "cyrillic-ext"], weight: ["400", "500"] });
const serif = Literata({ variable: "--font-literata", subsets: ["latin", "cyrillic", "cyrillic-ext"], weight: ["400", "500"] });

// Картинку превью Next.js берёт из opengraph-image.png
export const metadata: Metadata = {
  metadataBase: new URL("https://yerkegali.vercel.app"),
  title: ru.meta.title,
  description: ru.meta.description,
  openGraph: {
    type: "website",
    locale: "ru_RU",
    title: ru.meta.title,
    description: ru.meta.description,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={ru.lang}>
      <body className={`${sans.variable} ${mono.variable} ${serif.variable}`}>{children}</body>
    </html>
  );
}
