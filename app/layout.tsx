import type { Metadata } from "next";
import { Instrument_Sans, Sora } from "next/font/google";
import { AppToaster } from "@/components/app-toaster";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: { default: "Covet", template: "%s · Covet" },
  description: "A curated multi-vendor marketplace — one storefront, one checkout.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sora.variable} ${instrumentSans.variable} h-full antialiased`} suppressHydrationWarning>
      {/* Browser extensions (e.g. Grammarly) inject attributes on <html>/<body> before hydration. */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        {children}
        <AppToaster />
      </body>
    </html>
  );
}
