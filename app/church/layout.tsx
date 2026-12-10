import type { Metadata } from "next";
import Link from "next/link";
import styles from "./church.module.css";

export const metadata: Metadata = {
  title: "Church of Cosmism · Legal setup",
  description: "Texas formation workspace for the Church of Cosmism.",
};

const nav = [
  { href: "/church", label: "Home" },
  { href: "/church/founding", label: "Founding" },
  { href: "/church/founding/bylaws", label: "Bylaws" },
  { href: "/church/charge", label: "Charge" },
];

export default function ChurchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link href="/church" className={styles.brand}>
          Church of Cosmism
        </Link>
        <nav className={styles.nav} aria-label="Setup">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <p className={styles.locale}>Texas · Legal setup</p>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <p>Church of Cosmism · Texas legal setup</p>
        <p className={styles.footerNote}>
          Internal formation workspace. Not a public church site. Not legal
          advice.
        </p>
      </footer>
    </div>
  );
}
