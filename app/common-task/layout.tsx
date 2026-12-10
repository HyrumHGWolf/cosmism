import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Church of Cosmism",
  description:
    "A church of the Common Task: overcome death, restore the dead, and exalt the human family through religion and science together.",
};

export default function CommonTaskLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
