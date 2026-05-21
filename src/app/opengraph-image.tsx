import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Lumen Cover — Insurance that reads itself.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #FBF8F1 0%, #F4EFE3 60%, #EDE5D2 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ display: "flex", gap: 4 }}>
            <div style={{ width: 6, height: 24, background: "#C56A4A", borderRadius: 3 }} />
            <div style={{ width: 6, height: 36, background: "#C56A4A", borderRadius: 3 }} />
            <div style={{ width: 6, height: 28, background: "#C56A4A", borderRadius: 3 }} />
            <div style={{ width: 6, height: 18, background: "#C56A4A", borderRadius: 3 }} />
          </div>
          <span style={{ fontSize: 28, color: "#C56A4A", fontWeight: 600 }}>
            lumen·cover
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <span
            style={{
              fontSize: 24,
              color: "#C56A4A",
              letterSpacing: 4,
              textTransform: "uppercase",
              fontFamily: "sans-serif",
            }}
          >
            Insurance · Plainly stated
          </span>
          <span style={{ fontSize: 96, color: "#1F1812", lineHeight: 1.02, fontWeight: 500, letterSpacing: -2.4 }}>
            Insurance that{" "}
            <span style={{ color: "#C56A4A", fontStyle: "italic" }}>
              reads itself.
            </span>
          </span>
          <span style={{ fontSize: 22, color: "#6B5C50", marginTop: 12 }}>
            AI-assisted policy and claims platform for individuals, families, and brokers.
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
