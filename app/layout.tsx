import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "inGeniusly — Unlock Your Brain Superpower",
  description: "In 2 months, unlock your brain superpower. Think better. Work better. Interact better.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
