import { pageMetadata } from "@/components/SiteLayout";
import { GuidesPage } from "@/components/TranslatedPages";
import strings from "@/lib/i18n/de.mjs";

export const metadata = pageMetadata("de", "guides/", strings.guidesPage);

export default function Page() {
  return <GuidesPage lang="de"/>;
}
