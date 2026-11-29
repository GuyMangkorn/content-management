import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

const appName = process.env.NEXT_PUBLIC_APP_NAME ?? "Content Management";

export const metadata: Metadata = {
  title: appName,
  description:
    "Content publishing and analytics hub for YouTube, TikTok, and Instagram.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <Link href="/">
            <strong>{appName}</strong>
          </Link>
          <nav>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/data-deletion">Data Deletion</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <span>{appName}</span>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/data-deletion">Data Deletion</Link>
        </footer>
      </body>
    </html>
  );
}
