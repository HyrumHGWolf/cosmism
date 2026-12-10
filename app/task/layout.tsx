import type { Metadata } from "next";
import { Literata, Spectral, DM_Sans } from "next/font/google";
import styles from "./task.module.css";

const serif = Literata({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-task-serif",
  display: "swap",
});

const display = Spectral({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-task-display",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-task-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Church of Cosmism",
  description:
    "I will establish this church so my family may be together forever.",
};

export default function TaskLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${serif.variable} ${display.variable} ${sans.variable} ${styles.root}`}
    >
      {children}
    </div>
  );
}
