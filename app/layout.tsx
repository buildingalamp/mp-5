import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import { DM_Sans } from "next/font/google";

export const metadata: Metadata = {
  title: "CS392S MP-5",
  description: "MP-5: URL Shortener",
};

const dmSans = DM_Sans({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.className} antialiased min-h-screen bg-black`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
