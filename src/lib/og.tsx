import { ImageResponse } from "next/og";
import { getDictionary, type Lang } from "@/content";

// 1200x630 share card in the site's monochrome style
export function renderOgImage(lang: Lang) {
  const t = getDictionary(lang);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          color: "#111111",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 3, textTransform: "uppercase" }}>
          <span>Kauã Moreira</span>
          <span style={{ color: "#6b6b6b" }}>{t.hero.role}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 96, fontWeight: 700, lineHeight: 0.98, letterSpacing: -4 }}>
          {t.hero.lines.map((line, i) => (
            <span key={line} style={{ color: i === t.hero.lines.length - 1 ? "#6b6b6b" : "#111111" }}>
              {line}
            </span>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid #111111",
            paddingTop: 22,
            fontSize: 22,
            color: "#6b6b6b",
          }}
        >
          <span>{t.hero.location}</span>
          <span>kauamoreira.vercel.app</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
