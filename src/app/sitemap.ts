import type { MetadataRoute } from "next"
import { site } from "@/content/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [["/", 1], ["/about-us/", 0.7], ["/health-tips/", 0.6], ["/services/", 0.8], ["/branches/", 0.8], ["/faq/", 0.6], ["/contact-us/", 0.7], ["/privacy-policy/", 0.2], ["/terms-of-use/", 0.2], ["/cookie-policy/", 0.2]]
  return pages.map(([path, priority]) => ({ url: `${site.url}${path}`, priority, changeFrequency: "monthly" }))
}
