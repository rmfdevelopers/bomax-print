import type { Metadata } from "next";
import { Space_Mono } from "next/font/google";
import "./globals.css";

const spaceMono = Space_Mono({ 
  weight: ["400", "700"],
  subsets: ["latin"], 
  variable: "--font-heading" 
});

export const metadata: Metadata = {
  title: "Bomax Print | Technical Print Engineering",
  description: "Lagos-based print engineering specialists providing high-precision packaging and brand identity.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${spaceMono.variable} ${spaceMono.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}