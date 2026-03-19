import type { Metadata } from "next";
import { Exo_2, Manrope } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteProvider } from "@/components/site-provider";

const manrope = Manrope({
  variable: "--font-main",
  subsets: ["latin", "cyrillic"],
});

const exo = Exo_2({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "FORGE PC | Кастомные ПК на заказ",
  description:
    "Кастомные ПК на заказ для игр, стриминга, работы, монтажа, 3D, разработки и локального ИИ.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      data-theme="light"
      suppressHydrationWarning
      className={`${manrope.variable} ${exo.variable} antialiased`}
    >
      <body className="site-root">
        <SiteProvider>
          <SiteHeader />
          <div className="page-content">{children}</div>
          <SiteFooter />
        </SiteProvider>
      </body>
    </html>
  );
}
