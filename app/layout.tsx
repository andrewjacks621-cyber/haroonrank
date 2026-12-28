import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sewage Cleanup Norfolk NE | Coming Soon",
  description:
    "Our Sewage Cleanup Norfolk NE website is under development. Check back soon for information about sewage cleanup and restoration services in Norfolk, Nebraska.",
  robots: { index: false, follow: false }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
