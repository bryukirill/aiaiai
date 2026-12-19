import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "aiaiai — Intelligence, amplified.",
  description: "A clear-eyed view of artificial intelligence, technology, and what comes next.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
