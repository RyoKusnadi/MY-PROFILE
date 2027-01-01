import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ryokusnadi.vercel.app"),
  title: "Ryo Kusnadi | Software Engineer",
  description: "Software Engineer · AI Builder · Open-Source Contributor · Ex-Shopee.",
  openGraph: {
    title: "Ryo Kusnadi | Software Engineer",
    description: "Software Engineer · AI Builder · Open-Source Contributor · Ex-Shopee.",
    url: "https://ryokusnadi.vercel.app",
    siteName: "Ryo Kusnadi",
    images: [
      {
        url: "/main.png",
        width: 1200,
        height: 630,
        alt: "Ryo Kusnadi Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryo Kusnadi | Software Engineer",
    description: "Software Engineer · AI Builder · Open-Source Contributor · Ex-Shopee.",
    images: ["/main.png"],
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' }
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
