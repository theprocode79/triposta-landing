import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://triposta.com"),
  title: "Triposta | Handcrafted Trips to Thailand, Vietnam & Bali",
  description:
    "Discover curated travel packages to Thailand, Vietnam and Bali. Island-hopping, temple trails, honeymoon escapes — all planned for you.",
  openGraph: {
    title: "Triposta | Handcrafted Trips to Thailand, Vietnam & Bali",
    description:
      "Curated travel packages to Thailand, Vietnam and Bali — island-hopping, temple trails, honeymoon escapes and more.",
    url: "https://triposta.com",
    siteName: "Triposta",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-body bg-grid-glow">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
