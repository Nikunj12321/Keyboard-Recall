import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Share_Tech_Mono, JetBrains_Mono } from "next/font/google";
import { EazoProvider } from "@eazo/sdk/react";
import { cn } from "@/utils/utils";
import { Toaster } from "@/components/ui/sonner";
import { UserSyncEffect } from "@/components/user-profile/user-sync-effect";
import { TypingAppProvider } from "@/contexts/TypingAppContext";

const shareTechMono = Share_Tech_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
});
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-body",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : undefined;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Terminal Telemetry — Typing Performance Diagnostic",
  description:
    "An obsessive typing performance diagnostic for layout purists, featuring real-time acceleration tracking and interactive visual keyboard calibration.",
  openGraph: {
    title: "Terminal Telemetry",
    description: "Real-time WPM, WPM², and keyboard layout switching.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#08090A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full antialiased", shareTechMono.variable, jetBrainsMono.variable)}
    >
      <body
        className="min-h-full flex flex-col"
        style={{ backgroundColor: "var(--color-accent)", color: "var(--color-text-primary)", fontFamily: "var(--font-body)" }}
      >
        <EazoProvider>
          <UserSyncEffect />
          <TypingAppProvider>
            {children}
          </TypingAppProvider>
          <Toaster />
        </EazoProvider>
      </body>
    </html>
  );
}
