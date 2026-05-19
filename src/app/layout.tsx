import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";
import BootstrapClient from "@/components/shared/BootstrapClient";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Manyavar Mohey | Premium Wedding & Festive Wear for Men, Women & Kids",
  description: "Shop the exquisite collection of Indian wedding and festive wear at Manyavar & Mohey. Explore Royal Sherwanis, Indo-Western, Kurta Sets, Bridal Lehengas, and Traditional Sarees designed to celebrate your unique vibe.",
  keywords: "Manyavar, Mohey, Indian Wedding Wear, Sherwani, Lehenga, Kurta Pajama, Indo-Western, Saree, Festive Wear, Groom Wear, Bridal Wear",
  authors: [{ name: "Manyavar Mohey" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${outfit.variable} h-100`}>
      <body className="d-flex flex-column min-vh-100">
        <BootstrapClient />
        {children}
      </body>
    </html>
  );
}
