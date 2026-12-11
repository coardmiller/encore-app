import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { asset } from "@/lib/site.mjs";
import { PAGES } from "@/lib/facts.mjs";

const description = "Two step-by-step guides: how to keep track of the concerts you've been to, and how to find the exact date and setlist of one from years ago.";
export const metadata: Metadata = { title: "Concert guides from Shows", description, alternates: { canonical: "guides/" }, openGraph: { title: "Concert guides from Shows", description, url: "guides/" } };

export default function Page() {
  return <ReadingPage title="Guides" >
    {(PAGES as string[][]).filter(([p]) => p.startsWith("guides/")).map(([p, t, d]) => <section key={p}><h2><a href={asset(`/${p}`)}>{t}</a></h2><p>{d}</p></section>)}
  </ReadingPage>;
}
