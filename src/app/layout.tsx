import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Oswald } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Je. Mo. Gugale (जे. मो. गुगळे) — Heritage Silk & Sarees Since 1899",
  description:
    "Handwoven Kanjivaram, Paithani, and Banarasi silks since 1899. Interactive lookbook, silk deck, clothes rail, and 3D weave showcase.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${oswald.variable} antialiased`}
    >
      <body className="bg-[#FAF8F5] text-[#1A1210] font-sans overflow-x-hidden selection:bg-[#8B1E24] selection:text-white">
        {children}
      </body>
    </html>
  );
}
