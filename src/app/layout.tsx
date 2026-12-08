import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daniel Wilson | AI & Full-Stack Software Engineer",
  description:
    "Daniel Wilson is an AI and full-stack software engineer building dependable products, agent systems, and production software.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
