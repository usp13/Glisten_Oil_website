import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "./globals.css";
import { QuoteProvider } from "@/components/QuoteContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileQuickBar } from "@/components/MobileQuickBar";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export const metadata: Metadata = {
  title: {
    default: "Glisten International — Pure Castor Oil & Global Export",
    template: "%s | Glisten International",
  },
  description:
    "B2B processor and global exporter of FSG, Pale Pressed, Cold Pressed Virgin, BP/USP/EP Castor Oil and specialty castor derivatives from Gujarat, India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="bg-white text-[#1F1A15] min-h-screen flex flex-col antialiased">
        <QuoteProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileQuickBar />
        </QuoteProvider>
      </body>
    </html>
  );
}
