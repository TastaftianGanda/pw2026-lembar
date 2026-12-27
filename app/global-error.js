"use client";

export default function GlobalError({ reset }) {
  return (
    <html lang="id">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
          padding: "4rem 1.25rem",
        }}
      >
        <h1 style={{ fontSize: "1.75rem" }}>Lembar sedang bermasalah</h1>
        <p style={{ color: "#555" }}>
          Terjadi kesalahan tak terduga. Silakan muat ulang halaman.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            marginTop: "1rem",
            padding: "0.6rem 1.2rem",
            borderRadius: "999px",
            border: "none",
            background: "#4c1d95",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Muat ulang
        </button>
      </body>
    </html>
  );
}