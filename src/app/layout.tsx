import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { QuoteProvider } from "@/components/QuoteContext";
import { SiteHeader, SiteFooter, FloatingActions } from "@/components/site/Layout";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#142033",
};

export const metadata: Metadata = {
  title: {
    default: "Glisten International — India's Trusted Castor Oil Export Partner",
    template: "%s | Glisten International",
  },
  description:
    "Premium castor oil and castor oil derivatives exporter from Gujarat, India. Supplying pharmaceutical, cosmetics, lubricant, and industrial buyers worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="min-h-screen flex flex-col bg-background text-foreground antialiased">
        <QuoteProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <FloatingActions />
        </QuoteProvider>
      </body>
    </html>
  );
}
