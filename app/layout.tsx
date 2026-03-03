import type { Metadata } from "next";
import "./globals.css";
import { geist, geistMono } from "./fonts";

export const metadata: Metadata = {
  title: "Muhammad Rizki Budiman - Creative Developer",
  description: "Creative Developer Portfolio showcasing innovative projects and technical expertise",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geist.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
