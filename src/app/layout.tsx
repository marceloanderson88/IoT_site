import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://curso-eletronica-iot.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Curso Online de Eletrônica Prática, Soldagem e IoT",
  description:
    "Aprenda eletrônica básica, soldagem de componentes, microcontroladores e IoT em um curso online com videoaulas, apostilas e projetos práticos. Do ferro de solda ao primeiro projeto conectado.",
  keywords: [
    "curso de eletrônica online",
    "curso de eletrônica básica",
    "curso de soldagem",
    "curso de Arduino",
    "curso de ESP32",
    "curso de IoT",
    "eletrônica para iniciantes",
    "microcontroladores",
    "projetos maker",
    "prototipagem eletrônica",
  ],
  authors: [{ name: "Eletrônica Prática com IoT" }],
  creator: "Eletrônica Prática com IoT",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    title: "Curso Online de Eletrônica Prática, Soldagem e IoT",
    description:
      "Curso online com videoaulas, apostilas e projetos guiados. Aprenda eletrônica do zero, soldagem, microcontroladores (Arduino/ESP32) e IoT.",
    siteName: "Eletrônica Prática com IoT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Curso Online de Eletrônica Prática, Soldagem e IoT",
    description:
      "Aprenda eletrônica do zero ao seu primeiro projeto conectado. Videoaulas, apostilas e projetos guiados.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
