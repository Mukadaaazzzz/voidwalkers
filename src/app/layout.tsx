import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "VOIDWALKERS",
  description:
    "3456 Identities. No Leaders. No Followers. Only Walkers. A generative collection built for Robinhood Chain.",
  openGraph: {
    title: "VOIDWALKERS",
    description:
      "3456 Identities. No Leaders. No Followers. Only Walkers. A generative collection built for Robinhood Chain.",
    type: "website",
  },
  icons: {
    icon: "/brand/logo-mark.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="grain min-h-full flex flex-col bg-void text-foreground">
        {children}
      </body>
    </html>
  );
}
