import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Noesis — Digital Infrastructure for Industry",
  description:
    "Custom ERP systems, enterprise platforms, and industrial software. We build the digital backbone of modern manufacturing and operations.",
  keywords: [
    "ERP",
    "enterprise software",
    "industrial software",
    "CNC",
    "manufacturing",
    "custom software",
    "digital infrastructure",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
