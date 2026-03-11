import type { Metadata } from "next";
import { Inter, Anton } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });

export const metadata: Metadata = {
  title: "Premium Thumbnail Design | Engineered for Clicks",
  description: "High CTR YouTube thumbnails using psychology, visual hierarchy, and curiosity-driven storytelling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${anton.variable} font-sans bg-black text-white antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
