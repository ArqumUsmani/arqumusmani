import { renderOgImage, OG_SIZE } from "@/lib/og";

export const alt = "Arqum Usmani — Senior Product Designer & UI Engineer";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return renderOgImage({
    eyebrow: "Arqum Usmani · Product Designer & UI Engineer",
    title: "I design and build software people stop fighting with.",
  });
}
