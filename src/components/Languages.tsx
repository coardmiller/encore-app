import { langPath, languagesOf, STRINGS, type Lang } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

// The footer's row of languages: only the ones this page exists in, and nothing at all when that
// is English alone. path is the page's English path.
export function Languages({ lang, path }: { lang: Lang; path: string }) {
  const langs = languagesOf(path);
  if (langs.length === 1) return null;
  return <nav className="languages" aria-label={STRINGS[lang].menu.language}>
    {langs.map((l) => <a key={l} href={asset(`/${langPath(l, path)}`)} lang={l} hrefLang={l} aria-current={l === lang ? "page" : undefined}>{STRINGS[l].name}</a>)}
  </nav>;
}
