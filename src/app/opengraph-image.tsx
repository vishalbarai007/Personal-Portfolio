import { ImageResponse } from "next/og";

export const alt = "Vishal Barai — Full Stack Developer Portfolio";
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
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050507",
          color: "#F4F2F0",
          padding: "56px 68px",
          border: "1px solid #29292D",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            fontSize: 18,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#A1A1AA",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 10,
                height: 10,
                backgroundColor: "#B91F32",
              }}
            />
            <span>PORTFOLIO</span>
          </div>
          <span>MUMBAI, INDIA</span>
        </div>

        {/* Main Identity Block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              fontSize: 112,
              fontWeight: 900,
              letterSpacing: "-0.02em",
              lineHeight: 0.95,
              color: "#F4F2F0",
              textTransform: "uppercase",
            }}
          >
            VISHAL BARAI
          </div>

          <div
            style={{
              width: 120,
              height: 6,
              backgroundColor: "#B91F32",
            }}
          />

          <div
            style={{
              fontSize: 30,
              color: "#D4D4D8",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginTop: 6,
            }}
          >
            FULL STACK DEVELOPER · AI &amp; WEB SOLUTIONS
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            borderTop: "1px solid #29292D",
            paddingTop: 24,
            fontSize: 18,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#A1A1AA",
          }}
        >
          <span>NEXT.JS · REACT · TYPESCRIPT · SPRING BOOT · DOCKER</span>
          <span style={{ color: "#F4F2F0" }}>VISHAL - BARAI</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
