import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/JsonLd";
import { FAQ } from "@/lib/facts.mjs";
import { alternates } from "@/lib/i18n/index.mjs";
import { PAGE_CT } from "@/lib/site.mjs";

const description = "What Shows does, what it costs, where your concerts are kept and whether you need an account. Short answers about the concert tracker for iPhone.";
export const metadata: Metadata = { title: "Shows: questions and answers", description, alternates: alternates("en", "faq/"), openGraph: { title: "Shows: questions and answers", description, url: "faq/" } };

export default function Page() {
  return <ReadingPage title="Questions and answers" path="faq/" ct={PAGE_CT.faq}>
    <FaqJsonLd/>
    <BreadcrumbJsonLd trail={[["Questions", "faq/"]]}/>
    {FAQ.map(([q, a]: string[]) => <section key={q}><h2>{q}</h2><p>{a}</p></section>)}
  </ReadingPage>;
}
