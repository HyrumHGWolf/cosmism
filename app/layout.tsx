import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Manrope,
  Reenie_Beanie,
} from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/** Margin-note voice: rushed pencil scribble on the temple sheet */
const notes = Reenie_Beanie({
  variable: "--font-notes",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Temple of Divine Wisdom",
  description:
    "Resurrection starts here. The Common Task is humanity's shared duty: to overcome death, restore life to all who have died, and bring nature under intelligent and moral dominion so that life may continue without end.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} ${notes.variable}`}>
        {children}
      </body>
    </html>
  );
}
