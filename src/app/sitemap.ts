import type { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", changeFrequency: "daily" as const, priority: 1.0 },
    { path: "/about-us", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/contact-us", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/services", changeFrequency: "weekly" as const, priority: 0.9 },

    // Dedicated Services
    { path: "/chimney-repair-service", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/stove-repair-service", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/hob-repair-service", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/mixer-grinder-repair-service", changeFrequency: "weekly" as const, priority: 0.9 },

    // Local SEO Pages
    { path: "/chimney-repair-in-bhondsi", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/stove-repair-in-bhondsi", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/hob-repair-in-bhondsi", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/mixer-grinder-repair-in-bhondsi", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/home-appliance-repair-in-bhondsi", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/home-appliance-repair-in-maruti-kunj", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/home-appliance-repair-in-sohna", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/home-appliance-repair-in-gurgaon", changeFrequency: "weekly" as const, priority: 0.85 },

    // Information & Legal
    { path: "/faq", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/privacy-policy", changeFrequency: "yearly" as const, priority: 0.4 },
    { path: "/terms-and-conditions", changeFrequency: "yearly" as const, priority: 0.4 },
    { path: "/sitemap", changeFrequency: "monthly" as const, priority: 0.5 },
  ];

  const lastMod = new Date("2026-11-23T00:00:00Z");

  return routes.map((route) => ({
    url: `${BUSINESS_INFO.domain}${route.path}`,
    lastModified: lastMod,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
