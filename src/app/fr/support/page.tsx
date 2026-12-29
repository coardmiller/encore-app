import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/components/SiteLayout";
import strings from "@/lib/i18n/fr.mjs";

export const metadata = pageMetadata("fr", "support/", strings.support);

export default function Page() {
  return <LegalPage kind="support" lang="fr"/>;
}
