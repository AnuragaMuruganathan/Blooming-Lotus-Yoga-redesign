import type { Metadata, Viewport } from "next";
import "./globals.css";
import { cormorant, sansation } from "./fonts";
import { site } from "@/content/site";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.blooming-lotus-yoga.com"),
  title: {
    default: "Blooming Lotus Yoga — Bali Yoga Teacher Training & Retreats in Ubud",
    template: "%s · Blooming Lotus Yoga",
  },
  description: site.description,
  icons: { icon: "/brand/lotus.png", apple: "/brand/lotus.png" },
  openGraph: {
    title: "Blooming Lotus Yoga",
    description: site.description,
    images: ["/images/yoga-resort-ubud.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1e2a22",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sansation.variable} ${cormorant.variable} antialiased`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-amber focus:px-5 focus:py-3 focus:font-bold focus:text-ink"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
