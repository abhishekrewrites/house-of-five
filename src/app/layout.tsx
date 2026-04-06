import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "House of 5 | Where chai becomes ritual",
  description: "A premium café offering crafted chai blends.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-[#0f0b08] text-[#f4eae1] antialiased min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
