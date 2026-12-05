"use client";

import "./globals.css";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#f5f3ef", color: "#162430", fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>
        <main style={{ maxWidth: 720, margin: "0 auto", padding: "96px 24px" }}>
          <p style={{ letterSpacing: "0.16em", textTransform: "uppercase", fontSize: 12, color: "#1c4158" }}>
            OrionTrustLabs
          </p>
          <h1 style={{ fontSize: 40, fontWeight: 500, letterSpacing: "-0.02em", color: "#0c1b2a" }}>
            The site hit an unexpected error.
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: "#3c4b59" }}>
            Refresh the page. If it continues, use the contact form once the site is back.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{ marginTop: 24, background: "#0c1b2a", color: "#f5f3ef", border: 0, padding: "10px 16px" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
