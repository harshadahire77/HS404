import Link from "next/link";

export default function NotFound() {
  return (
    <main className="notfound">
      <div>
        <span className="eyebrow">
          HS404 / SYSTEM MESSAGE
        </span>

        <h1>404</h1>

        <h2>High costs not found.</h2>

        <p>
          This page was not found either.
          Let’s get you back on track.
        </p>

        <Link href="/" className="button">
          Back to homepage ↗
        </Link>
      </div>
    </main>
  );
}