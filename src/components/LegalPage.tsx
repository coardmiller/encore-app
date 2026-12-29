import legal from "@/lib/legal.json";
import { langPath, STRINGS, TRANSLATIONS, type Lang } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";
import { Languages } from "@/components/Languages";

type Block = { h?: string; p?: string };
// Web and email addresses, without the full stop or bracket that follows them.
const LINK = /(https?:\/\/[^\s)）。、]+[^\s.,)）。、]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

function Rich({ text }: { text: string }) {
  return <>{text.split(LINK).map((part, i) => i % 2 === 1
    ? <a key={i} href={part.includes("@") && !part.startsWith("http") ? `mailto:${part}` : part} style={{ color: "var(--encore-red)", fontWeight: 600 }}>{part}</a>
    : part)}</>;
}

// Privacy and terms are English only. Support is in every language: the English text is in
// legal.json and the translations are in src/lib/i18n/.
export function LegalPage({ kind, updated, lang = "en" }: { kind: "privacy" | "support" | "terms"; updated?: string; lang?: Lang }) {
  const [title, blocks] = lang === "en" ? (legal as unknown as Record<string, [string, Block[]]>)[kind] : [TRANSLATIONS[lang].support.heading, TRANSLATIONS[lang].support.blocks as Block[]];
  const { menu } = STRINGS[lang];
  return <main style={{ minHeight: "100vh", background: "radial-gradient(900px 500px at 85% -10%, #3a0b07 0%, var(--encore-bg) 60%)" }}>
    <nav className="max-w-[760px] mx-auto px-6 pt-6 pb-2 flex items-center justify-between gap-5">
      <a href={asset(`/${langPath(lang, "")}`)} className="flex items-center gap-2.5"><img src={asset("/app-icon.png")} alt="" className="w-9 h-9"/><span className="font-semibold text-[15px]">Shows</span></a>
      <div className="flex flex-wrap justify-end gap-x-5 gap-y-1 text-[13px]" style={{ color: "var(--encore-muted)" }}><a href={asset(`/${langPath(lang, "support/")}`)}>{menu.support}</a><a href={asset("/privacy/")} hrefLang="en">{menu.privacy}</a><a href={asset("/terms/")} hrefLang="en">{menu.terms}</a></div>
    </nav>
    <article className="max-w-[760px] mx-auto px-6 py-12">
      <h1 className="text-[clamp(2.2rem,5vw,3.4rem)] font-bold leading-[1.05] mb-2" style={{ letterSpacing: "-.03em" }}>{title.replace(/^Shows (.)/, (_, c: string) => c.toUpperCase())}</h1>
      {updated && <p className="text-[13px] mb-8" style={{ color: "var(--encore-muted)" }}>Effective {updated}</p>}
      <div className="space-y-5 text-[16px] leading-[1.75]">
        {blocks.map((b, i) => b.h
          ? <h2 key={i} className="text-[19px] font-semibold pt-5" style={{ color: "var(--encore-text)" }}>{b.h}</h2>
          : <p key={i} style={{ color: "var(--encore-muted)" }}><Rich text={b.p ?? ""}/></p>)}
      </div>
    </article>
    {kind === "support" && <footer className="max-w-[760px] mx-auto px-6 pb-12 text-[13px]" style={{ color: "var(--encore-muted)" }}><Languages lang={lang} path="support/"/></footer>}
  </main>;
}
