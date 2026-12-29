import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/components/SiteLayout";
import strings from "@/lib/i18n/ja.mjs";

export const metadata = pageMetadata("ja", "support/", strings.support);

export default function Page() {
  return <LegalPage kind="support" lang="ja"/>;
}
