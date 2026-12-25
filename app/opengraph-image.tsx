import { ImageResponse } from "next/og";

export const alt = "Abdullah Ayman — Front-End Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0f14",
          backgroundImage:
            "linear-gradient(to right, rgba(38,217,140,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(38,217,140,0.08) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          fontFamily: "monospace",
          padding: 48,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            height: "100%",
            backgroundColor: "#151b23",
            border: "4px solid #3a485c",
            boxShadow: "14px 14px 0 #05070a",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "18px 28px",
              background: "linear-gradient(90deg, #0c5f8a 0%, #15996c 100%)",
              color: "#ffffff",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 18,
                  height: 18,
                  backgroundColor: "#ffb000",
                  border: "2px solid #05070a",
                }}
              />
              <span>ABDULLAH_OS // HOME.EXE</span>
            </div>
            <span>LVL 05</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              flex: 1,
              padding: "48px 56px",
              gap: 20,
            }}
          >
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                padding: "8px 16px",
                border: "2px solid #ffb000",
                backgroundColor: "#0b0f14",
                color: "#ffb000",
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              FRONT-END ENGINEER · REACT · NEXT.JS · MFE
            </div>

            <div
              style={{
                fontSize: 72,
                fontWeight: 800,
                color: "#e6edf3",
                lineHeight: 1.05,
                letterSpacing: "0.02em",
              }}
            >
              ABDULLAH AYMAN
            </div>

            <div
              style={{
                fontSize: 34,
                fontWeight: 700,
                color: "#26d98c",
              }}
            >
              Front-End Engineer
            </div>

            <div
              style={{
                fontSize: 26,
                color: "#8b9bb0",
                marginTop: 8,
              }}
            >
              React 19 · Next.js · TypeScript · Micro-Frontends (+ RN &amp; CI/CD)
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "14px 28px",
              backgroundColor: "#1b232e",
              borderTop: "2px solid #242e3b",
              color: "#8b9bb0",
              fontSize: 20,
            }}
          >
            <span>~/abdullah/home — EGYPT (UTC+2)</span>
            <span style={{ color: "#38bdf8" }}>
              abdullah-aymn-portfolio.vercel.app
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
