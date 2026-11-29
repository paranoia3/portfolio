import type { Metadata } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import { ru } from "@/content/ru";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin", "cyrillic"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: ru.meta.title,
  description: ru.meta.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={ru.lang}>
      <body className={`${manrope.variable} ${jetbrains.variable}`}>{children}</body>
    </html>
  );
}
