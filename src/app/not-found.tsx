import Link from "next/link";

/** 404 page. TODO(design): make it match the site. */
export default function NotFound() {
  return (
    <main>
      <h1>Not found</h1>
      <p>That page does not exist.</p>
      <Link href="/">Back to the homepage</Link>
    </main>
  );
}
