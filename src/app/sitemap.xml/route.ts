import { activityCategories } from "@/lib/activity-galleries";

export function GET(request: Request) {
  const origin = new URL(process.env.SITE_URL || request.url).origin;
  const pages = [
    "/",
    "/about",
    "/academics",
    "/academics/nursery",
    "/academics/primary",
    "/activities",
    "/school-life",
    "/admissions",
    "/contact",
    "/careers",
    "/parent-corner",
    "/gallery",
    ...activityCategories.map(({ slug }) => "/activities/" + slug),
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((path) => `<url><loc>${origin}${path}</loc></url>`).join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
