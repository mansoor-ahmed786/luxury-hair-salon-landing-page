import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maison Luxe Hair Salon",
  description: "A modern luxury hair salon landing page.",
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
