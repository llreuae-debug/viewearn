import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "ViewEarn — Promote. Get Views. Earn Money.";
export const size = { width: 1200, height: 630 };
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
          padding: "64px",
          background: "linear-gradient(135deg, #081020 0%, #0B1B3A 50%, #14284F 100%)",
          color: "#FFFFFF",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #2563EB, #10B981)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
            }}
          >
            V
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "34px", fontWeight: 800 }}>ViewEarn</span>
            <span style={{ fontSize: "18px", color: "#93C5FD" }}>
              Promote. Get Views. Earn Money.
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            Earn Rs. 5,000 for Every 1 Million Verified Views.
          </div>
          <div style={{ fontSize: "26px", color: "#CBD5E1", lineHeight: 1.4 }}>
            Download approved brand videos, share on TikTok, Instagram Reels, Facebook & YouTube,
            and withdraw via JazzCash, Easypaisa & Bank Transfer.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#6EE7B7",
            fontWeight: 700,
          }}
        >
          <span>English & اردو • Pakistan Promoter Network</span>
          <span>Rs. 1,000 One-Time Lifetime</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
