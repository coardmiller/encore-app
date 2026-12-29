import { pageMetadata } from "@/components/SiteLayout";
import { GuidesPage } from "@/components/TranslatedPages";
import strings from "@/lib/i18n/ja.mjs";

export const metadata = pageMetadata("ja", "guides/", strings.guidesPage);

export default function Page() {
  return <GuidesPage lang="ja"/>;
}
