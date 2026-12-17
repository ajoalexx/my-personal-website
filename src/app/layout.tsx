import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ajo Alex — Software Engineer & Product Builder",
  description:
    "Personal portfolio of Ajo Alex, a Software Engineer & Product Builder based in Kerala, India crafting thoughtful digital products and scalable applications.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F3ED",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${playfair.variable} h-dvh w-screen overflow-hidden antialiased`}
    >
      <body className="h-dvh w-screen overflow-hidden bg-[#F5F3ED] font-sans text-[#24251F] selection:bg-[#8A9678]/25 selection:text-[#24251F]">
        {children}
      </body>
    </html>
  );
}
