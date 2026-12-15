import { ImageResponse } from "next/og";
import { brand } from "@/lib/brand";

export const alt = `${brand.name} — Play Free Online Games`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#62E3CF", color: "#073B5A", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ width: 92, height: 92, borderRadius: 24, background: "#0096C7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52 }}>▶</div>
          <div style={{ fontSize: 84, fontWeight: 900, letterSpacing: -2 }}>{brand.name}</div>
        </div>
        <div style={{ marginTop: 30, fontSize: 40, fontWeight: 700, color: "#073B5A" }}>Play Free Online Games</div>
        <div style={{ marginTop: 14, fontSize: 28, color: "rgba(7,59,90,.7)" }}>No download · No sign-up · Phone, tablet & desktop</div>
      </div>
    ),
    size,
  );
}
