import { ImageResponse } from "next/og";

export const alt = "Shalini Verma — Graphic & Visual Communication Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "66px 76px",
        background: "#ffffff",
        color: "#171717",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 48, height: 48, border: "1px solid #171717", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>SV</div>
        <span style={{ fontSize: 20 }}>Visual communication design</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 94, letterSpacing: "-5px", lineHeight: 1 }}>Shalini Verma</span>
        <span style={{ width: 80, height: 3, marginTop: 26, background: "#9c4c36" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#666666", fontSize: 18 }}>
        <span>Graphic &amp; Visual Communication Designer</span>
        <span>Varanasi, India</span>
      </div>
    </div>,
    size,
  );
}
