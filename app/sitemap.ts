import type { MetadataRoute } from "next";

const paths = [
  "/",
  "/website-laten-maken/",
  "/custom-software/",
  "/diensten/",
  "/prijzen/",
  "/werkwijze/",
  "/over/",
  "/contact/",
  "/vragen/",
  "/werk/",
  "/werk/janssen-voetbalschool/",
  "/werk/aetherfield/",
  "/blog/",
  "/blog/wat-kost-een-website/",
  "/blog/website-of-custom-software/",
  "/blog/website-via-whatsapp/",
  "/noord-limburg/",
  "/website-maken-venlo/",
  "/website-maken-venray/",
  "/website-maken-horst-aan-de-maas/",
  "/website-maken-peel-en-maas/",
  "/website-maken-beesel/",
  "/website-maken-bergen/",
  "/website-maken-gennep/",
  "/website-maken-mook-en-middelaar/",
  "/privacy.html",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `https://jordivdheuvel.me${path === "/" ? "/" : path}`,
    lastModified: "2026-12-28",
    ...(path === "/"
      ? {
          images: [
            "https://jordivdheuvel.me/assets/work/janssen-landing.jpg",
            "https://jordivdheuvel.me/assets/work/aether-landing.jpg",
          ],
        }
      : {}),
  }));
}
