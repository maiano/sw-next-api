import type { MetadataRoute } from "next";

const baseUrl = "https://sw-next-api.vercel.app";
const documentationPaths = [
  "/docs",
  "/docs/base-url",
  "/docs/people",
  "/docs/films",
  "/docs/planets",
  "/docs/species",
  "/docs/starships",
  "/docs/vehicles",
  "/docs/core-concepts",
  "/docs/types",
  "/docs/validation",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://sw-next-api.vercel.app",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...documentationPaths.map((path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "/docs" ? 0.9 : 0.7,
    })),
  ];
}
