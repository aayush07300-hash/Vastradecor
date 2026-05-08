import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import LayoutShell from "@/components/layout/LayoutShell";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Topshelf | Everyday Celebrations",
    template: "%s | Topshelf",
  },
  description:
    "Shop Topshelf for affordable clothing, homeware, and everyday essentials. Discover modern styles, quality basics, and great value across every category.",
  keywords: [
    "ecommerce",
    "clothing",
    "homeware",
    "fashion",
    "men",
    "women",
    "lifestyle",
    "premium",
    "affordable",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Topshelf",
    title: "Topshelf | Everyday Celebrations",
    description:
      "Shop Topshelf for affordable clothing, homeware, and everyday essentials.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Topshelf | Everyday Celebrations",
    description:
      "Shop Topshelf for affordable clothing, homeware, and everyday essentials.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
