import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 16,
          border: "2px solid rgba(16, 185, 129, 0.55)",
          position: "relative",
        }}
      >
        <div
          style={{
            color: "#34d399",
            fontSize: 34,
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
            top: 9,
            right: 9,
            width: 9,
            height: 9,
            borderRadius: 999,
            background: "#34d399",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
