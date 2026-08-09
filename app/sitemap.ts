import type { MetadataRoute } from "next";
import { getQuestions, getVehicles } from "@/lib/data/catalogue";
import { SITE_URL } from "@/lib/config/monetisation";

// XML sitemap at /sitemap.xml (SPEC §6/§10). Covers the SEO surfaces: home,
// index pages, every model page, every question page, methodology, and the
// eVED explainer. The interactive /ask tool is intentionally excluded.

export const revalidate = 604800; // weekly, matching the ISR pages

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [vehicles, questions] = await Promise.all([getVehicles(), getQuestions()]);
  const now = new Date();

  const url = (path: string) => `${SITE_URL}${path}`;

  const staticPages: MetadataRoute.Sitemap = [
    { url: url("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: url("/cars"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: url("/questions"), lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: url("/methodology"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: url("/2028-mileage-tax"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: url("/compare"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: url("/guides"), lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: url("/guides/ev-range-explained"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/guides/ev-vs-petrol-cost-uk"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/guides/home-ev-charging-guide"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/guides/ev-tariffs-compared"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/guides/ev-grants-uk"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/guides/ev-insurance-costs-uk"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/guides/best-used-evs-under-15k"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/guides/uk-charging-networks-compared"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/guides/ev-road-trip-planning-uk"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/data/real-vs-wltp-range-gap"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: url("/guides/best-ev-chargers-uk"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/guides/ev-leasing-vs-buying-uk"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/guides/ev-charging-cables-guide"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/guides/ev-charger-installation-cost"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/guides/best-small-evs-uk"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/guides/chinese-evs-uk"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/guides/octopus-energy-ev-guide"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/privacy"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: url("/terms"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: url("/cookies"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const modelPages: MetadataRoute.Sitemap = vehicles.map((v) => ({
    url: url(`/cars/${v.slug}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const questionPages: MetadataRoute.Sitemap = questions.map((q) => ({
    url: url(`/questions/${q.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...modelPages, ...questionPages];
}
