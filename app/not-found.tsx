import Link from "next/link";
import { Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <main className="error-page">
      <Terminal size={35} aria-hidden="true" />
      <p className="command">error 404</p>
      <h1>Page not found.</h1>
      <Link className="button primary" href="/">Return home</Link>
    </main>
  );
}
