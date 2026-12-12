export default function Loading() {
  return (
    <div className="container status-page" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p>Loading homes…</p>
    </div>
  );
}
