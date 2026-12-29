import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/components/SiteLayout";
import strings from "@/lib/i18n/es.mjs";

export const metadata = pageMetadata("es", "support/", strings.support);

export default function Page() {
  return <LegalPage kind="support" lang="es"/>;
}
