import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { site } from "@/lib/content";

export const alt =
  "Asogwa Dickson — creative designer, web developer and Meta ads specialist";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpengraphImage() {
  const portrait = await readFile(join(process.cwd(), "public", "portrait.jpg"));
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          gap: 56,
          backgroundColor: "#F3F2EF",
          color: "#111111",
          padding: "64px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            minWidth: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 48,
                height: 48,
                borderRadius: 8,
                backgroundColor: "#111111",
                color: "#F3F2EF",
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              AD
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 17,
                fontWeight: 500,
                letterSpacing: 5,
              }}
            >
              {site.brand}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              style={{
                display: "flex",
                fontSize: 68,
                fontWeight: 600,
                letterSpacing: -2.5,
                lineHeight: 1.02,
              }}
            >
              I build, design
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 68,
                fontWeight: 600,
                letterSpacing: -2.5,
                lineHeight: 1.02,
              }}
            >
              and develop.
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 6,
                fontSize: 23,
                color: "#6B6B6B",
              }}
            >
              Websites that convert. Meta ads that bring the traffic.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              borderTop: "1px solid #E0DFDC",
              paddingTop: 20,
              fontSize: 16,
              color: "#6B6B6B",
            }}
          >
            <div style={{ display: "flex" }}>
              Design → Development → Meta Ads
            </div>
            <div style={{ display: "flex" }}>
              {site.url.replace(/^https?:\/\//, "")}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: 372,
            height: "100%",
            borderRadius: 8,
            overflow: "hidden",
            border: "1px solid #E0DFDC",
            backgroundColor: "#E8E4DC",
          }}
        >
          <img
            src={portraitSrc}
            alt=""
            width={372}
            height={502}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 35%",
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}
