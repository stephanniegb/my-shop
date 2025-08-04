import type { Metadata } from "next";
import { Red_Hat_Text } from "next/font/google";
import "./globals.css";

const redHatText = Red_Hat_Text({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-red-hat-text",
});

export const metadata: Metadata = {
  title: "Dessert Shop - Product List with Cart",
  description:
    "A beautiful dessert shop with product list and shopping cart functionality",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${redHatText.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
