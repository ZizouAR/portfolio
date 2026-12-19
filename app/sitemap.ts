import type { MetadataRoute } from "next";
import { profile } from "./data/profile";

/* Une seule page : le sitemap ne liste que l'accueil. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: profile.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
