import type { Metadata } from "next";
import { Manrope, Prata, Kalnia } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "@/providers/session-provider";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const prata = Prata({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-prata",
});

const kalnia = Kalnia({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  variable: "--font-kalnia",
});

export const metadata: Metadata = {
  title: "Nikah Planner - Muslim Wedding Planning",
  description:
    "Plan your Muslim and desi wedding with cultural awareness. Multi-day events, family collaboration, and culturally-aware timelines.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${prata.variable} ${kalnia.variable} antialiased`}>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
