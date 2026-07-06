import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const title = searchParams.get("title") ?? "IA Tech — Automatización con Propósito";
  const subtitle =
    searchParams.get("subtitle") ??
    "Transformamos infraestructura manual en sistemas autónomos.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px 80px",
          background: "#0a0a0a",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Grid background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(0,245,212,0.05) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(0,230,118,0.03) 0%, transparent 50%)",
          }}
        />

        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 48,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: "rgba(0,245,212,0.1)",
              border: "1px solid rgba(0,245,212,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#00f5d4",
              fontWeight: 700,
              fontSize: 14,
              fontFamily: "monospace",
            }}
          >
            IA
          </div>
          <span
            style={{ color: "#ffffff", fontSize: 22, fontWeight: 600 }}
          >
            Tech
          </span>
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.1,
            margin: "0 0 20px",
            maxWidth: 900,
          }}
        >
          {title}
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 24,
            color: "#6b7280",
            margin: 0,
            maxWidth: 700,
          }}
        >
          {subtitle}
        </p>

        {/* Bottom badge */}
        <div
          style={{
            position: "absolute",
            bottom: 60,
            right: 80,
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: "#00f5d4",
            fontSize: 14,
            fontFamily: "monospace",
          }}
        >
          iatech.dev
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
