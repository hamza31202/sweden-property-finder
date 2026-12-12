import Link from "next/link";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="container status-page">
      <p className="status-code" aria-hidden="true">
        404
      </p>
      <h1>We could not find that home</h1>
      <p>
        The page you are looking for may have been sold, moved, or never
        existed. Let us take you back to the search.
      </p>
      <div className="cta-actions cta-actions--center">
        <Link href="/properties" className="button button--accent button--large">
          Search homes in Sweden
        </Link>
        <Link href="/" className="button button--ghost button--large">
          Back to home
        </Link>
      </div>
    </div>
  );
}
