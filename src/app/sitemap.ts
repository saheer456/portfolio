import type { MetadataRoute } from "next"
import { blogPosts } from "@/app/data/blogs"

export const dynamic = "force-static"

const SITE_URL = "https://saheerkhan.app"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-18")

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/resume`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ]

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  return [...staticRoutes, ...blogRoutes]
}
