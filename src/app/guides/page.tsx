import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { asset } from "@/lib/site.mjs";
import { PAGES } from "@/lib/facts.mjs";

const description = "Plain guides for people who go to concerts: how to keep track of the ones you've been to and how to find an old one again.";
export const metadata: Metadata = { title: "Concert guides from Shows", description, alternates: { canonical: "guides/" }, openGraph: { title: "Concert guides from Shows", description, url: "guides/" } };

export default function Page() {
  return <ReadingPage title="Guides" lead="Plain answers for people who go to concerts.">
    {(PAGES as string[][]).filter(([p]) => p.startsWith("guides/")).map(([p, t, d]) => <section key={p}><h2><a href={asset(`/${p}`)}>{t}</a></h2><p>{d}</p></section>)}
  </ReadingPage>;
}
