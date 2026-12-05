import { ImageResponse } from "next/og";

export const alt = "OrionTrustLabs — blockchain security and protocol intelligence infrastructure";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0c1b2a",
          color: "#f5f3ef",
          padding: "68px",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 3 }}>ORIONTRUSTLABS · SWITZERLAND</div>
        <div style={{ display: "flex", fontSize: 62, lineHeight: 1.12, maxWidth: 920 }}>
          Real-time blockchain security and protocol intelligence.
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#93a6b4" }}>Infrastructure in development</div>
      </div>
    ),
    { ...size },
  );
}
