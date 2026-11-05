import type { Metadata } from "next";
import "./globals.css";

/**
 * Root layout — required by Next.js. Must contain <html> and <body>.
 *
 * TODO: add the site header and footer here once they exist.
 * TODO(design): set the real fonts and global styles.
 */
export const metadata: Metadata = {
  title: "Junker Comics",
  description: "TODO: one-line description of the site.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
