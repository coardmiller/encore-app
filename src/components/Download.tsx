import { campaign, STRINGS, type Lang } from "@/lib/i18n/index.mjs";
import { appStoreUrl, asset, PAGE_CT } from "@/lib/site.mjs";

// Apple's own "Download on the App Store" badge, unmodified, from
// toolbox.marketingtools.apple.com (fetched December 1, 2026; the translated ones December 28).
// Apple's rules: never redraw or recolour it, keep it at least 40px tall, and leave a quarter of
// its height clear on every side. Black is Apple's preferred badge; its grey outline is for dark pages.
// ct is the page's English App Store campaign name; the language is added here.
export function Download({ ct = PAGE_CT.home, lang = "en" }: { ct?: string; lang?: Lang }) {
  const { src, width, alt } = STRINGS[lang].badge;
  return <a className="store-badge" href={appStoreUrl(campaign(lang, ct))}>
    <img src={asset(src)} width={width} height="56" alt={alt}/>
  </a>;
}
