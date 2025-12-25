import type { Metadata } from "next";
// Đổi Inter thành Space_Grotesk
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

// Cấu hình font
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "Portfolio built with Next.js and Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Áp dụng font mới */}
      <body className={spaceGrotesk.className}>{children}</body>
    </html>
  );
}
