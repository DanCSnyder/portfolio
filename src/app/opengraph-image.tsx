import { ImageResponse } from "next/og";
import { record } from "@/lib/content";

const { profile } = record;

export const alt = `${profile.name}, ${profile.target_role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 80, background: "#0f172a", color: "#f8fafc" }}>
        <div style={{ fontSize: 72, fontWeight: 700 }}>{profile.name}</div>
        <div style={{ fontSize: 40, marginTop: 16, color: "#93c5fd" }}>{profile.target_role}</div>
        <div style={{ fontSize: 30, marginTop: 32, color: "#cbd5e1" }}>{profile.headline}</div>
      </div>
    ),
    size,
  );
}
