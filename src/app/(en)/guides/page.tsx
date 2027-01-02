import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { GUIDES, guidePath } from "@/lib/guides.mjs";
import { alternates } from "@/lib/i18n/index.mjs";
import { ROUNDUP } from "@/lib/roundup.mjs";
import { asset, PAGE_CT } from "@/lib/site.mjs";
import { CONCERT_LOG } from "@/lib/tools.mjs";

const description = "Step-by-step guides: keeping track of the concerts you've been to, finding old dates and setlists, importing a concert list, and making a concert wrapped for the year.";
export const metadata: Metadata = { title: "Concert guides from Shows", description, alternates: alternates("en", "guides/"), openGraph: { title: "Concert guides from Shows", description, url: "guides/" } };

export default function Page() {
  return <ReadingPage title="Guides" path="guides/" ct={PAGE_CT.guides}>
    <BreadcrumbJsonLd trail={[["Guides", "guides/"]]}/>
    {GUIDES.map((g) => <section key={g.slug}><h2><a href={asset(`/${guidePath(g)}`)}>{g.title}</a></h2><p>{g.summary}</p></section>)}
    <section><h2><a href={asset(`/${ROUNDUP.path}`)}>{ROUNDUP.title}</a></h2><p>{ROUNDUP.summary}</p></section>
    <section><h2><a href={asset(`/${CONCERT_LOG.path}`)}>{CONCERT_LOG.title}</a></h2><p>{CONCERT_LOG.summary}</p></section>
  </ReadingPage>;
}
