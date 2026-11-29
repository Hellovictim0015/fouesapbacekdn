import { ImageResponse } from "next/og";

export const alt = "FocusX: study focus app and Reels blocker for students";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The picture shown when the site is shared on WhatsApp, Telegram, X, LinkedIn and in search previews. */
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0a1a12", color: "#effff4" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 44, fontWeight: 800 }}>
          <div style={{ width: 72, height: 72, borderRadius: 22, background: "#173826", display: "flex", alignItems: "center", justifyContent: "center", color: "#c8f560", fontSize: 48 }}>X</div>
          FocusX
        </div>
        <div style={{ marginTop: 36, fontSize: 96, fontWeight: 800, lineHeight: 1, display: "flex", flexDirection: "column" }}>
          <span>Study.</span>
          <span style={{ color: "#c8f560" }}>Don&apos;t scroll.</span>
        </div>
        <div style={{ marginTop: 32, fontSize: 34, color: "#9db8a8" }}>Block Reels, Shorts &amp; distracting apps. Focus timer, planner, AI study buddy.</div>
      </div>
    ),
    size,
  );
}
