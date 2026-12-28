import { asset } from "@/lib/site.mjs";
import { Download } from "@/app/Download";

// The plain reading layout for the FAQ and the guides: same header and colours as
// the support and legal pages, with the download badge at the end.
export function ReadingPage({ title, ct, lead, updated, children }: { title: string; ct: string; lead?: string; updated?: string; children: React.ReactNode }) {
  return <main className="reading" style={{ minHeight: "100vh", background: "radial-gradient(900px 500px at 85% -10%, #3a0b07 0%, var(--encore-bg) 60%)" }}>
    <nav className="max-w-[760px] mx-auto px-6 pt-6 pb-2 flex items-center justify-between" aria-label="Main navigation">
      <a href={asset("/")} className="flex items-center gap-2.5"><img src={asset("/app-icon.png")} alt="" className="w-9 h-9"/><span className="font-semibold text-[15px]">Shows</span></a>
      <div className="flex gap-5 text-[13px]" style={{ color: "var(--encore-muted)" }}><a href={asset("/faq/")}>Questions</a><a href={asset("/guides/")}>Guides</a><a href={asset("/support/")}>Support</a></div>
    </nav>
    <article className="max-w-[760px] mx-auto px-6 py-12">
      <h1 className="text-[clamp(2rem,4.6vw,3.1rem)] font-bold leading-[1.08] mb-4" style={{ letterSpacing: "-.03em" }}>{title}</h1>
      {lead && <p className="text-[19px] leading-[1.6] mb-3" style={{ color: "var(--encore-text)" }}>{lead}</p>}
      {updated && <p className="text-[13px] mb-6" style={{ color: "var(--encore-muted)" }}>Updated {updated}</p>}
      <div className="reading-body">{children}</div>
      <aside className="reading-get" aria-label="Get Shows">
        <img src={asset("/app-icon.png")} width="64" height="64" alt=""/>
        <div><p><strong>Shows</strong> is a concert tracker for iPhone. Free to download; Shows Pro is needed to keep adding concerts.</p><Download ct={ct}/></div>
      </aside>
    </article>
    <footer className="max-w-[760px] mx-auto px-6 pb-12 flex flex-wrap gap-5 text-[13px]" style={{ color: "var(--encore-muted)" }}>
      <a href={asset("/")}>Shows</a><a href={asset("/faq/")}>Questions</a><a href={asset("/guides/")}>Guides</a><a href={asset("/support/")}>Support</a><a href={asset("/privacy/")}>Privacy</a><a href={asset("/terms/")}>Terms</a>
    </footer>
  </main>;
}
