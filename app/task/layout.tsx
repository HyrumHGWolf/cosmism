import type { Metadata } from "next";
import { Source_Serif_4, IBM_Plex_Mono } from "next/font/google";
import { TaskChrome } from "./TaskChrome";
import "./task-surface.css";
import styles from "./task.module.css";

const serif = Source_Serif_4({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-task-serif",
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
  title: "Church of Cosmism (draft)",
  description:
    "I will establish this church so my family may be together forever.",
};

export default function TaskLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${serif.variable} ${mono.variable} ${styles.root}`}>
      <TaskChrome />
      {children}
    </div>
  );
}
