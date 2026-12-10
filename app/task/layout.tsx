import type { Metadata } from "next";
import { Special_Elite, IBM_Plex_Mono } from "next/font/google";
import styles from "./task.module.css";

const typewriter = Special_Elite({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-task-type",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-task-mono",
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
    <div className={`${typewriter.variable} ${mono.variable} ${styles.root}`}>
      {children}
    </div>
  );
}
