import { Phone } from "@/components/stageshow/phone";
import { Download } from "@/components/Download";
import { Languages } from "@/components/Languages";
import { FAQ } from "@/lib/facts.mjs";
import { campaign, langPath, STRINGS, type Lang } from "@/lib/i18n/index.mjs";
import { appStoreUrl, asset, APP_STORE_LIVE, PAGE_CT } from "@/lib/site.mjs";
import "./journal.css";

type Icon = "save" | "photos" | "setlist" | "story" | "share" | "remind";

function BenefitIcon({ kind }: { kind: Icon }) {
  return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === "save" ? <><rect x="4" y="8" width="24" height="16" rx="3"/><path d="M12 8v16M4 14h4M4 18h4"/></>
      : kind === "photos" ? <><rect x="4" y="7" width="24" height="18" rx="3"/><circle cx="11" cy="13" r="2"/><path d="M4 22l7-6 5 4 4-3 8 6"/></>
      : kind === "setlist" ? <><path d="M10 7h16M10 13h16M10 19h16M10 25h10"/><circle cx="5" cy="7" r="1"/><circle cx="5" cy="13" r="1"/><circle cx="5" cy="19" r="1"/><circle cx="5" cy="25" r="1"/></>
      : kind === "story" ? <><path d="M5 27V15M12 27V9M19 27v-8M26 27V5"/></>
      : kind === "share" ? <><path d="M16 19V4M10 9l6-5 6 5"/><path d="M8 14H6v13h20V14h-2"/></>
      : <><path d="M8 22V14a8 8 0 0 1 16 0v8l2 3H6l2-3Z"/><path d="M13 28h6"/></>}
  </svg>;
}

// The questions people ask first; the full list is on /faq/. Translations keep the English order,
// so the position of the English question finds the translated one.
const HOME_QUESTIONS = ["How much does Shows cost?", "Do I need an account?", "Can I add concerts from years ago?", "Where do the setlists come from?", "Is my concert journal private?", "What happens to my concerts if I cancel Shows Pro?"];

// In the order of home.benefits and home.gallery in src/lib/i18n/.
const ICONS: Icon[] = ["save", "photos", "setlist", "story", "share", "remind"];
const GALLERY = ["02-home", "03-pins", "04-add", "05-keep", "06-stats", "07-share"];

export function Home({ lang }: { lang: Lang }) {
  const { home: t, menu, iconAlt, faq } = STRINGS[lang];
  const to = (page: string) => asset(`/${langPath(lang, page)}`);
  // Screenshots of the app in this language: public/product/de/, public/gallery/de/ and so on. English has no folder.
  const shot = (folder: string, file: string) => asset(`/${folder}/${lang === "en" ? "" : `${lang}/`}${file}.jpg`);
  return <div className="field-journal">
    <a href="#journal-main" className="journal-skip">{menu.skip}</a>
    <header className="journal-nav section-wrap">
      <a className="journal-brand" href={to("")} aria-label={menu.showsHome}><img src={asset("/app-icon.png")} width="44" height="44" alt=""/><span>Shows</span></a>
      <nav aria-label={menu.main}><a href="#the-journal">{menu.features}</a><a href={to("support/")}>{menu.support}</a>{APP_STORE_LIVE && <a className="nav-download" href={appStoreUrl(campaign(lang, PAGE_CT.home))}>{menu.getApp} <span aria-hidden="true">↗</span></a>}</nav>
    </header>
    <main id="journal-main">
      <section className="journal-hero section-wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <img className="hero-icon" src={asset("/app-icon.png")} width="124" height="124" alt={iconAlt}/>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 id="hero-title">{t.tagline[0]}<br/><span>{t.tagline[1]}</span></h1>
          <p className="hero-description">{t.intro}</p>
          <Download lang={lang}/>
          <p className="hero-disclosure">{t.disclosure}</p>
        </div>
        <figure className="phone-composition" aria-label={t.phones}>
          <div className="phone-stage ss-stage" data-theme="dark" data-fidelity="realistic">
            <Phone width={270} frame="photo" status={false} island={false} className="phone-spots" capture={<img className="native-screen" src={shot("product", "stats")} width="1206" height="2622" alt={t.statsAlt} fetchPriority="high"/>}/>
            <Phone width={288} frame="photo" status={false} island={false} className="phone-journal" capture={<img className="native-screen" src={shot("product", "detail")} width="1206" height="2622" alt={t.detailAlt} fetchPriority="high"/>}/>
          </div>
          <figcaption>{t.sample}</figcaption>
        </figure>
      </section>
      <section id="the-journal" className="journal-benefits section-wrap" aria-labelledby="benefits-title">
        <div className="benefits-heading"><p className="eyebrow">{t.benefitsEyebrow}</p><h2 id="benefits-title">{t.benefitsTitle}</h2><p>{t.benefitsText}</p></div>
        <div className="benefit-grid">
          {t.benefits.map(([title, text], i) => <article key={title}><BenefitIcon kind={ICONS[i]}/><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>
      <section className="journal-gallery" aria-labelledby="gallery-title">
        <div className="section-wrap"><p className="eyebrow">{t.galleryEyebrow}</p><h2 id="gallery-title">{t.galleryTitle}</h2></div>
        <ul className="gallery-row" tabIndex={0} aria-label={t.galleryLabel}>
          {GALLERY.map((file, i) => <li key={file}><img src={shot("gallery", file)} width="720" height="1564" alt={t.gallery[i]} loading="lazy"/></li>)}
        </ul>
      </section>
      <section className="journal-keeping section-wrap" aria-labelledby="keeping-title">
        <h2 id="keeping-title">{t.keepingTitle}</h2>
        {t.keeping.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
      </section>
      <section className="journal-close section-wrap" aria-label={menu.getShows}><img src={asset("/app-icon.png")} width="112" height="112" alt=""/><h2>{t.closeTitle}</h2><Download lang={lang}/><p>{t.close[0]}{" "}<br/>{t.close[1]}</p></section>
      <section className="journal-questions section-wrap" aria-labelledby="questions-title">
        <h2 id="questions-title">{t.questionsTitle}</h2>
        <dl>{(faq as string[][]).filter((_, i) => HOME_QUESTIONS.includes(FAQ[i][0])).map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
        <p className="questions-more"><a href={to("faq/")}>{t.allQuestions}</a><a href={to("guides/")}>{menu.guides}</a></p>
      </section>
    </main>
    <footer className="journal-footer section-wrap"><a className="footer-wordmark" href={to("")}>Shows</a><nav aria-label={menu.footer}><a href={to("faq/")}>{menu.questions}</a><a href={to("guides/")}>{menu.guides}</a><a href={to("support/")}>{menu.support}</a><a href={asset("/privacy/")} hrefLang="en">{menu.privacy}</a><a href={asset("/terms/")} hrefLang="en">{menu.terms}</a></nav><small>© {new Date().getFullYear()} Coard Miller</small><Languages lang={lang} path=""/></footer>
  </div>;
}
