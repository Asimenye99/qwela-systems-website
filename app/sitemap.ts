import type { MetadataRoute } from "next"

const routes = ["", "/about", "/services", "/approach", "/who-we-serve", "/impact", "/contact"]

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://qwelasystems.com"
  return routes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }))
}
