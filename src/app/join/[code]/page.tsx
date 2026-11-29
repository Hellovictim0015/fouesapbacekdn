import type { Metadata } from "next";
import { normalizeLinkCode } from "@/server/family/codes";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Join FocusX",
  description: "Your parent invited you to FocusX.",
  robots: { index: false, follow: false },
};

const PLAY_URL = process.env.PLAY_STORE_URL ?? "https://play.google.com/store/apps/details?id=com.techbytex.foues";

/**
 * The page a parent's share link opens: /join/<code>. Two buttons:
 *  - Install: the Play Store link carries the code as the install referrer, so the app signs the child in by itself on first open.
 *  - Open: the app is already installed; focusx://join/<code> opens it and signs the child in.
 * The code is never shown or logged here. An invalid code just shows the plain install button.
 */
export default async function Join({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const normalized = normalizeLinkCode(decodeURIComponent(code));
  const install = normalized ? `${PLAY_URL}${PLAY_URL.includes("?") ? "&" : "?"}referrer=${encodeURIComponent(`focusx_join=${normalized}`)}` : PLAY_URL;
  const open = normalized ? `focusx://join/${normalized}` : null;

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#07140d", color: "#fff", fontFamily: "system-ui, sans-serif", padding: 24 }}>
      <div style={{ maxWidth: 420, width: "100%", textAlign: "center" }}>
        <h1 style={{ fontSize: 32, margin: "0 0 8px" }}>FocusX</h1>
        <p style={{ color: "#9fd8bd", margin: "0 0 28px" }}>
          {normalized ? "Your parent added you. Install FocusX and you will be signed in automatically." : "Study with focus. Install FocusX."}
        </p>
        <a href={install} style={btn("#c4f542", "#12210a")}>Install FocusX</a>
        {open && (
          <a href={open} style={{ ...btn("transparent", "#c4f542"), border: "2px solid #c4f542", marginTop: 12 }}>
            Already installed? Open FocusX
          </a>
        )}
        {normalized && <p style={{ color: "#7aa592", fontSize: 13, marginTop: 24 }}>This link works once. Do not share it with anyone else.</p>}
      </div>
    </main>
  );
}

function btn(bg: string, color: string): React.CSSProperties {
  return { display: "block", padding: "16px 20px", borderRadius: 999, background: bg, color, fontWeight: 700, fontSize: 17, textDecoration: "none" };
}
