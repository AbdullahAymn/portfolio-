import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/portfolio", "/contact"].map(
    (route) => ({
      url: `${SITE_URL}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })
  );

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${SITE_URL}/portfolio/${project.id}`,
    changeFrequency: "monthly" as const,
    priority: project.group === "enterprise" ? 0.85 : 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
