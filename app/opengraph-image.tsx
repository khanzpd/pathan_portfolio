import { ImageResponse } from "next/og";

export const alt = "Pathan Dastagiri Khan — Technical Lead";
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
          background: "#09090b",
          color: "#f3efe6",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            color: "#d7b57a",
            fontSize: 22,
            letterSpacing: 6,
          }}
        >
          <span>PDK</span>
          <span>BENGALURU</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, fontWeight: 700, letterSpacing: -2, lineHeight: 0.95 }}>
            Pathan Dastagiri Khan
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#a39c91" }}>
            Technical Lead · Product Lead · Laravel
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
