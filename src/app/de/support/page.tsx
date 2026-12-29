import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/components/SiteLayout";
import strings from "@/lib/i18n/de.mjs";

export const metadata = pageMetadata("de", "support/", strings.support);

export default function Page() {
  return <LegalPage kind="support" lang="de"/>;
}
