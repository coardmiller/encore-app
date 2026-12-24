import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { asset } from "@/lib/site.mjs";
import { PAGES } from "@/lib/facts.mjs";

const description = "Step-by-step guides: keeping track of the concerts you've been to, finding old dates and setlists, importing a concert list, and making a concert wrapped for the year.";
export const metadata: Metadata = { title: "Concert guides from Shows", description, alternates: { canonical: "guides/" }, openGraph: { title: "Concert guides from Shows", description, url: "guides/" } };

export default function Page() {
  return <ReadingPage title="Guides" >
    {(PAGES as string[][]).filter(([p]) => p.startsWith("guides/")).map(([p, t, d]) => <section key={p}><h2><a href={asset(`/${p}`)}>{t}</a></h2><p>{d}</p></section>)}
  </ReadingPage>;
}
