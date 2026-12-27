import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import LoadingScreen from "@/components/LoadingScreen";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: false,
});

const title = "Raditya Yusuf Ramadhan | Pengembang Perangkat Lunak";
const description =
  "Portofolio Raditya Yusuf Ramadhan, mahasiswa S1 Informatika Universitas Jenderal Soedirman: proyek web, pengalaman kerja, dan organisasi.";

// Vercel sets this at build time, so a custom domain is picked up on its own.
const siteUrl = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "portofolio-raditya-five.vercel.app"}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Raditya Yusuf Ramadhan",
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FBFBF9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${sans.variable} ${display.variable} overflow-x-clip bg-paper font-sans text-ink antialiased selection:bg-ink selection:text-butter`}
      >
        <MotionProvider>
          <LoadingScreen />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
