import Link from "next/link";
import { getTours } from "@/lib/api";
import type { Locale } from "@/lib/types";
import { pagePath } from "@/lib/routes";
import { guideCopy } from "@/lib/seo/guide-copy";
import { webPageSchema, tourListSchema } from "@/lib/seo/schema";
import { StructuredData } from "@/components/StructuredData";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/TravelDesign";
import { getMessages } from "@/messages";

export async function TravelGuideContent({ locale }: { locale: Locale }) {
  const copy = guideCopy[locale];
  const t = getMessages(locale);
  const tours = (await getTours(locale)).filter((tour) => ["VAI-01", "VAI-02", "VAI-04", "VAI-05", "VAI-14"].includes(tour.code));
  return <div className="bg-ivory min-h-screen pb-20">
    <StructuredData data={webPageSchema(locale, "guide")} />
    <StructuredData data={tourListSchema(tours, locale)} />
    <PageHero eyebrow="Vamos a La India · Delhi" title={copy.heading} description={copy.intro} image="/images/himalaya.jpg" imageAlt="" />
    <Breadcrumbs locale={locale} items={[{ name: t.nav.home, href: pagePath(locale) }, { name: copy.link, href: pagePath(locale, "guide") }]} />
    <article className="travel-container max-w-5xl space-y-12 pt-8">
      <p className="text-lg leading-relaxed">{copy.identity}</p>
      <section aria-labelledby="route-comparison">
        <h2 id="route-comparison" className="font-serif text-2xl mb-5">{copy.compare}</h2>
        <div className="overflow-x-auto rounded-xl border border-plum/20 bg-white">
          <table className="w-full text-sm text-left">
            <caption className="sr-only">{copy.compare}</caption>
            <thead className="bg-sky"><tr>{copy.columns.map((column) => <th key={column} scope="col" className="p-4">{column}</th>)}</tr></thead>
            <tbody>{tours.map((tour) => <tr key={tour.code} className="border-t border-plum/10">
              <th scope="row" className="p-4"><Link className="underline underline-offset-4" href={pagePath(locale, "tours", tour.slug)}>{tour.title}</Link></th>
              <td className="p-4">{tour.duration_label}</td><td className="p-4">{tour.destinations_summary}</td>
            </tr>)}</tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="planning-answers" className="space-y-6">
        <h2 id="planning-answers" className="font-serif text-2xl">{copy.questionsTitle}</h2>
        {copy.questions.map((item) => <section key={item.question} className="paper-panel">
          <h3 className="font-serif text-xl mb-3">{item.question}</h3><p className="leading-relaxed text-muted">{item.answer}</p>
        </section>)}
      </section>
      <section className="paper-panel">
        <h2 className="font-serif text-2xl mb-5">{copy.checklistTitle}</h2>
        <ul className="list-disc pl-5 space-y-3">{copy.checklist.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <div className="flex flex-wrap gap-4">
        <Link className="travel-button travel-button-plum" href={pagePath(locale, "contact")}>{copy.contact}</Link>
        <Link className="travel-button border border-plum" href={pagePath(locale, "tours")}>{copy.allTours}</Link>
      </div>
    </article>
  </div>;
}
