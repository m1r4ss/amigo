import type { Metadata, Viewport } from "next";
import { Reveal } from "@/components/Reveal";
import { Metrika } from "@/components/Metrika";
import { MascotLook } from "@/components/mascot/MascotLook";
import { links, meta } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(links.site),
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "Амиго",
    title: meta.title,
    description: meta.ogDescription,
    url: "/",
    images: ["/assets/tabby.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffc700",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>
        {/* анимации появления включаются только при работающем JS */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {children}
        <Reveal />
        <MascotLook />
        <Metrika />
      </body>
    </html>
  );
}
