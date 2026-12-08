import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Providiustech: AI customer support agents for WhatsApp, web chat, Instagram, Telegram, Facebook and email";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logo = await readFile(join(process.cwd(), "public/img/logo-mark.png"));
const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0a3f7a 0%, #0b5fd0 55%, #2b8af5 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={logoSrc} width={60} height={64} alt="" />
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>Providiustech</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2 }}>New Frontiers In</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2, color: "#a8efff" }}>
            Customer Support
          </div>
          <div style={{ marginTop: 28, fontSize: 30, lineHeight: 1.35, color: "rgba(255,255,255,0.88)", maxWidth: 960 }}>
            AI agents that answer your customers on WhatsApp, web chat, Instagram, Telegram, Facebook and email.
          </div>
        </div>
        <div style={{ fontSize: 26, color: "rgba(255,255,255,0.75)" }}>providiustech.com</div>
      </div>
    ),
    size,
  );
}
