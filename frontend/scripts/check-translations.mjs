import fs from "node:fs";
const data = JSON.parse(fs.readFileSync(new URL("../lib/fallback-data.json", import.meta.url)));
const report = [];
for (const language of ["en", "hi"]) {
  for (const [slug, tour] of Object.entries(data[language].tourDetails)) {
    const original = data.es.tourDetails[slug];
    const copied = tour.itinerary_days.filter(day => original.itinerary_days.some(source => source.day_number === day.day_number && source.description === day.description));
    if (copied.length) report.push({ language, type: "tour", slug, copied_days: copied.map(day => day.day_number) });
  }
  for (const destination of data[language].destinations) {
    const original = data.es.destinations.find(d => d.slug === destination.slug);
    const fields = ["description", "history", "attractions_summary"].filter(field => destination[field] && destination[field] === original[field]);
    if (fields.length) report.push({ language, type: "destination", slug: destination.slug, copied_fields: fields });
  }
}
console.log(JSON.stringify({ note: "Incomplete translations remain accessible but must not appear in hreflang or sitemap. This detects copied prose, not translation quality.", issues: report }, null, 2));
if (process.env.REQUIRE_COMPLETE_TRANSLATIONS === "true" && report.length) process.exitCode = 1;
