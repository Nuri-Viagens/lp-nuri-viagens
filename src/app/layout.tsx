import type { Metadata } from "next";
import { DM_Sans, Urbanist } from "next/font/google";
import localFont from "next/font/local";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const kopubBatang = localFont({
  src: "../fonts/KoPubBatang-Regular.ttf",
  variable: "--font-kopub-batang",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nuriviagens.com.br"), // Substitua pelo domínio real depois
  title: {
    default: "Nuri Viagens | Viagem dos sonhos para a Coreia do Sul",
    template: "%s | Nuri Viagens"
  },
  description: "Gente como você, que ama a cultura coreana e trabalha para que sua única preocupação seja aproveitar o momento. Descubra pacotes de turismo para fãs de K-pop, K-dramas e cultura coreana.",
  keywords: [
    "Viagem para Coreia do Sul",
    "Turismo Coreia",
    "K-pop tour",
    "K-drama tour",
    "Pacotes de viagem Coreia",
    "Cultura coreana",
    "Seul turismo",
    "Nuri Viagens",
    "Agência de turismo Coreia"
  ],
  authors: [{ name: "Nuri Viagens" }],
  creator: "Nuri Viagens",
  publisher: "Nuri Viagens",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Nuri Viagens | Viagem dos sonhos para a Coreia do Sul",
    description: "Gente como você, que ama a cultura coreana e trabalha para que sua única preocupação seja aproveitar o momento.",
    url: "https://nuriviagens.com.br", // Substitua pelo domínio real depois
    siteName: "Nuri Viagens",
    images: [
      {
        url: "/open-graph.png", // Supondo que você nomeou assim na pasta /public
        width: 1200,
        height: 630,
        alt: "Nuri Viagens - Cultura Coreana e Turismo em Seul",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nuri Viagens | Coreia do Sul",
    description: "Gente como você, que ama a cultura coreana e trabalha para que sua única preocupação seja aproveitar o momento.",
    images: ["/open-graph.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/logo-nuri-viagens-pink.svg", // Supondo que tem uma logo lá
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${dmSans.variable} ${urbanist.variable} ${kopubBatang.variable}`}>
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
