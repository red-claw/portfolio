import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";

const siteTitle = "Greg Hayes — Full-Stack Engineer";
const siteDescription =
  "Greg Hayes builds fast, thoughtful software across the modern web.";

export const metadata: Metadata = {
  metadataBase: new URL("https://greghayes.com"),
  title: {
    default: siteTitle,
    template: "%s | Greg Hayes",
  },
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://greghayes.com",
    siteName: "Greg Hayes",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "greghayes.com",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-[#f5f5f5]">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
