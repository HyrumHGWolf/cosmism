import type { Metadata } from "next";
import { SimpleLab } from "./SimpleLab";

export const metadata: Metadata = {
  title: "Place cover images",
  description: "Drag images into place for the phone cover.",
};

export default function CoverLabPage() {
  return <SimpleLab />;
}
