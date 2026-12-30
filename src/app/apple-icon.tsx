import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #0d1b22 0%, #060b0f 100%)",
          borderRadius: 42,
          border: "4px solid rgba(16, 185, 129, 0.55)",
          position: "relative",
        }}
      >
        <div
          style={{
            color: "#34d399",
            fontSize: 94,
            fontWeight: 800,
            letterSpacing: "-0.06em",
            fontFamily: "monospace",
            lineHeight: 1,
          }}
        >
          Z
        </div>
        <div
          style={{
            position: "absolute",
            top: 24,
            right: 24,
            width: 22,
            height: 22,
            borderRadius: 999,
            background: "#34d399",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
