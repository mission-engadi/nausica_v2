import type { MetadataRoute } from "next";

// The site is a single public page; the sections are anchors on it.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://nausicadellavalle.org",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
