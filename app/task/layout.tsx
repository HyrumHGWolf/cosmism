import type { Metadata } from "next";
import { EB_Garamond, IM_Fell_English, Source_Sans_3 } from "next/font/google";
import styles from "./task.module.css";

const garamond = EB_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-ch-serif",
  display: "swap",
});

const fell = IM_Fell_English({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-ch-fell",
  display: "swap",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-ch-sans",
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
      className={`${garamond.variable} ${fell.variable} ${sans.variable} ${styles.root}`}
    >
      {children}
    </div>
  );
}
