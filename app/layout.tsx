import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://misticoni-christian-kfz-meisterbetrieb.chatgpt.site"),
  title: {
    default: "Misticoni Christian Kfz Meisterbetrieb Mainz-Mombach",
    template: "%s | Misticoni Christian Kfz Meisterbetrieb",
  },
  description:
    "Kfz Meisterbetrieb in Mainz-Mombach: Diagnose, Reparatur, Wartung, HU/AU Vorbereitung, Kontakt, Öffnungszeiten und Anfahrt.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Misticoni Christian Kfz Meisterbetrieb",
    description:
      "Persönliche Meisterwerkstatt in Mainz-Mombach für Diagnose, Reparatur und Wartung.",
    locale: "de_DE",
    type: "website",
    images: [
      {
        url: "/images/mainzer/workshop-engine.jpg",
        width: 600,
        height: 300,
        alt: "Kfz Reparaturarbeit im Motorraum",
      },
    ],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#111316",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
