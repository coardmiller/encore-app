import { asset, APP_STORE_URL } from "@/lib/site.mjs";

// Apple's own "Download on the App Store" badge, unmodified, from
// toolbox.marketingtools.apple.com (fetched December 1, 2026). Apple's rules: never
// redraw or recolour it, keep it at least 40px tall, and leave a quarter of its height
// clear on every side. Black is Apple's preferred badge; its grey outline is for dark pages.
export function Download() {
  return <a className="store-badge" href={APP_STORE_URL}>
    <img src={asset("/badges/download-on-the-app-store-black.svg")} width="168" height="56" alt="Download on the App Store"/>
  </a>;
}
