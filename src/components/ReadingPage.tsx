import { asset } from "@/lib/site.mjs";
import { langPath, STRINGS, type Lang } from "@/lib/i18n/index.mjs";
import { Download } from "@/components/Download";
import { Languages } from "@/components/Languages";

// The plain reading layout for the FAQ and the guides: same header and colours as
// the support and legal pages, with the download badge at the end.
// path is the page's English path, such as "faq/", and ct its English campaign name.
// after is anything that goes below the download box.
export function ReadingPage({ title, path, ct, lead, updated, lang = "en", after, children }: { title: string; path: string; ct: string; lead?: string; updated?: string; lang?: Lang; after?: React.ReactNode; children: React.ReactNode }) {
  const { menu, about, trial } = STRINGS[lang];
  const showTrial = /^(guides|tools|alternatives)\/./.test(path); // each guide, tool and "alternative to" page, but not the guides index
  const to = (page: string) => asset(`/${langPath(lang, page)}`);
  return <main className="reading" style={{ minHeight: "100vh", background: "radial-gradient(900px 500px at 85% -10%, #3a0b07 0%, var(--encore-bg) 60%)" }}>
    <nav className="max-w-[760px] mx-auto px-6 pt-6 pb-2 flex items-center justify-between" aria-label={menu.main}>
      <a href={to("")} className="flex items-center gap-2.5"><img src={asset("/app-icon.png")} alt="" className="w-9 h-9"/><span className="font-semibold text-[15px]">Shows</span></a>
      <div className="flex gap-5 text-[13px]" style={{ color: "var(--encore-muted)" }}><a href={to("faq/")}>{menu.questions}</a><a href={to("guides/")}>{menu.guides}</a><a href={to("support/")}>{menu.support}</a></div>
    </nav>
    <article className="max-w-[760px] mx-auto px-6 py-12">
      <h1 className="text-[clamp(2rem,4.6vw,3.1rem)] font-bold leading-[1.08] mb-4" style={{ letterSpacing: "-.03em" }}>{title}</h1>
      {lead && <p className="text-[19px] leading-[1.6] mb-3" style={{ color: "var(--encore-text)" }}>{lead}</p>}
      {updated && <p className="text-[13px] mb-6" style={{ color: "var(--encore-muted)" }}>{menu.updated.replace("{date}", updated)}</p>}
      <div className="reading-body">{children}</div>
      <aside className="reading-get" aria-label={menu.getShows}>
        <img src={asset("/app-icon.png")} width="64" height="64" alt=""/>
        <div><p><strong>Shows</strong>{about}</p><Download ct={ct} lang={lang}/>{showTrial && <p className="trial">{trial}</p>}</div>
      </aside>
      {after}
    </article>
    <footer className="max-w-[760px] mx-auto px-6 pb-12 flex flex-wrap gap-5 text-[13px]" style={{ color: "var(--encore-muted)" }}>
      <a href={to("")}>Shows</a><a href={to("faq/")}>{menu.questions}</a><a href={to("guides/")}>{menu.guides}</a><a href={to("support/")}>{menu.support}</a><a href={asset("/privacy/")} hrefLang="en">{menu.privacy}</a><a href={asset("/terms/")} hrefLang="en">{menu.terms}</a>
      <Languages lang={lang} path={path}/>
    </footer>
  </main>;
}
