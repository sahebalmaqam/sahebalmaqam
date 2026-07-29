import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "صاحب المقام | منصة الفلك والطاقة والميتافيزيقا";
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
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 70% 20%, rgba(139,92,246,0.35), transparent 55%), radial-gradient(circle at 20% 80%, rgba(240,192,64,0.18), transparent 50%), #0a0a0f",
          color: "#ffffff",
          fontFamily: "sans-serif",
          textAlign: "center",
          padding: "60px",
        }}
      >
        <div
          style={{
            fontSize: 34,
            color: "#f0c040",
            letterSpacing: 2,
            marginBottom: 18,
          }}
        >
          ✦ صاحب المقام ✦
        </div>
        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.25,
            background:
              "linear-gradient(135deg, #f0c040 0%, #8b5cf6 60%, #6366f1 100%)",
            backgroundClip: "text",
            color: "transparent",
            maxWidth: 980,
          }}
        >
          منصة الفلك والطاقة والميتافيزيقا
        </div>
        <div
          style={{
            fontSize: 26,
            color: "#a0a0b0",
            marginTop: 24,
            maxWidth: 900,
            lineHeight: 1.5,
          }}
        >
          فضاء وعي يتجاوز حدود المادة إلى حيث تلتقي الحكمة بالسر
        </div>
      </div>
    ),
    { ...size }
  );
}
