import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "radial-gradient(circle at 80% 20%, #2a1a5e 0%, #03040a 55%)",
          color: "#e8f3ff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: 8, color: "#22e6ff" }}>SYS.ONLINE // PORTFOLIO</div>
        <div style={{ fontSize: 140, fontWeight: 900, letterSpacing: 6, marginTop: 20 }}>CY3ER-CAT</div>
        <div style={{ fontSize: 30, marginTop: 20, color: "#8d9ac0", maxWidth: 900 }}>
          Engineering the future through code, AI & cybersecurity.
        </div>
        <div style={{ display: "flex", marginTop: 50, height: 6, width: 520, background: "linear-gradient(90deg,#22e6ff,#9d5cff,#ff2bd6)" }} />
      </div>
    ),
    size,
  );
}
