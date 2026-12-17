import type { Metadata } from "next";
import { Literata, Syne } from "next/font/google";
import { TaskChrome } from "./TaskChrome";
import "./task-surface.css";
import styles from "./task.module.css";

const brand = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-ch-brand",
  display: "swap",
});

const body = Literata({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-ch-body",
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
    <div
      className={`taskRoot ${brand.variable} ${body.variable} ${styles.root}`}
    >
      <TaskChrome />
      {children}
    </div>
  );
}
