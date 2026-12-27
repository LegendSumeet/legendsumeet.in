import { ImageResponse } from "next/og";

export const ogImageSize = {
  width: 1200,
  height: 630,
};

export const ogImageContentType = "image/png";

type OgImageInput = {
  eyebrow: string;
  title: string;
  description: string;
};

export function createOgImage({
  eyebrow,
  title,
  description,
}: OgImageInput) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 72px",
          color: "#fafafa",
          background:
            "linear-gradient(135deg, #09090b 0%, #18181b 58%, #312e81 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#c4b5fd",
          }}
        >
          <span>{eyebrow}</span>
          <span>legendsumeet.in</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              maxWidth: 1020,
              fontSize: title.length > 58 ? 58 : 68,
              lineHeight: 1.08,
              fontWeight: 700,
              letterSpacing: "-0.035em",
            }}
          >
            {title}
          </div>
          <div
            style={{
              maxWidth: 960,
              fontSize: 29,
              lineHeight: 1.35,
              color: "#d4d4d8",
            }}
          >
            {description}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 23,
            color: "#a1a1aa",
          }}
        >
          <span>Sumeet Vishwakarma</span>
          <span>•</span>
          <span>Founding Engineer & AI Full-Stack Software Engineer</span>
        </div>
      </div>
    ),
    ogImageSize,
  );
}