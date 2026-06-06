import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#8B1A1A',
};

export const metadata: Metadata = {
  title: "Galatasaray Spor Kulübü — Resmi İnternet Sitesi | UI Modernizasyon Konsepti",
  description:
    "Galatasaray Spor Kulübü resmi internet sitesi modernizasyon konsepti. Haberler, fikstür, GSPlus, GSTV, GSStore ve daha fazlası. 1905'ten bugüne şampiyonluk kültürü.",
  keywords: [
    "Galatasaray",
    "GS",
    "futbol",
    "basketbol",
    "voleybol",
    "GSTV",
    "GSPlus",
    "GSStore",
    "GSPara",
    "fikstür",
    "Türkiye Süper Lig",
  ],
  authors: [{ name: "Galatasaray SK" }],
  openGraph: {
    title: "Galatasaray Spor Kulübü — Resmi İnternet Sitesi",
    description: "1905'ten bugüne şampiyonluk kültürü. Galatasaray resmi sitesi.",
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Oswald:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
