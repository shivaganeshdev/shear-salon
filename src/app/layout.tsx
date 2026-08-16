import type { Metadata } from "next";
import { Unbounded, Figtree, Sacramento } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
});

const sacramento = Sacramento({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-sacramento",
});

export const metadata: Metadata = {
  title: "SHEAR - Premium Hair Artistry & Design",
  description: "Where architectural precision meets fluid artistry. London's premier destination for high-end hair design and sculptural styling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${unbounded.variable} ${figtree.variable} ${sacramento.variable} font-[family-name:var(--font-figtree)] bg-white text-[rgb(12,11,8)] overflow-x-hidden min-h-screen flex flex-col w-full relative`}
      >
        {children}
      </body>
    </html>
  );
}