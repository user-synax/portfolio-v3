import type { MetadataRoute } from "next";

import { getAllPosts } from "@/lib/posts";
import { projects } from "@/lib/projects";
import { ULTRON_SNAPSHOT, missionSlug } from "@/lib/ultron";

const SITE_URL = "https://synax.me";

/**
 * Sitemap covering the actual static routes in src/app:
 * / (page.tsx), /projects (+ every case study), /ultron (+ every mission),
 * /blogs (+ every post),
 * /contact. /api/contact is intentionally excluded — it is a POST endpoint,
 * not an indexable page. /rss.xml is a feed, not a page.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/ultron`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blogs`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  const projectPages: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const posts: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blogs/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const missionPages: MetadataRoute.Sitemap = ULTRON_SNAPSHOT.map((mission) => ({
    url: `${SITE_URL}/ultron/${missionSlug(mission)}`,
    lastModified: new Date(mission.start),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectPages, ...missionPages, ...posts];
}
