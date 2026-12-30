import type { Metadata, Viewport } from "next";
import { Fustat, Inter, Newsreader, Plus_Jakarta_Sans, Schibsted_Grotesk } from "next/font/google";
import "@/styles/tokens.css";
import "@/styles/globals.css";
import "@/styles/components.css";
import { EmbassiProvider } from "@/lib/store";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ToastViewport } from "@/components/ui/Primitives";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-newsreader",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const fustat = Fustat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fustat",
});

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-schibsted",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1B4332",
};

export const metadata: Metadata = {
  title: {
    default: "EMBASSI — Verified Real Estate Marketplace",
    template: "%s | EMBASSI",
  },
  description:
    "Discover and submit land, houses, living apartments, and commercial properties for sale with up to 20 high-resolution photos and YouTube video tours.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${jakarta.variable} ${fustat.variable} ${schibsted.variable} ${inter.variable}`}
    >
      <body>
        <EmbassiProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <ToastViewport />
        </EmbassiProvider>
      </body>
    </html>
  );
}
