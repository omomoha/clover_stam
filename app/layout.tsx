import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CloverStam Consulting | Web & Mobile Development",
  description: "Transform your ideas into stunning digital experiences. CloverStam Consulting offers professional web and mobile app development services tailored to your needs.",
  keywords: ["CloverStam", "web development", "mobile app", "software development", "digital solutions", "consulting"],
  authors: [{ name: "CloverStam Consulting" }],
  openGraph: {
    title: "CloverStam Consulting | Let's Build Something Amazing",
    description: "Transform your ideas into stunning digital experiences with CloverStam Consulting",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
