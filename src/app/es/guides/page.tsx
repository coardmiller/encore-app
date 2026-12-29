import { pageMetadata } from "@/components/SiteLayout";
import { GuidesPage } from "@/components/TranslatedPages";
import strings from "@/lib/i18n/es.mjs";

export const metadata = pageMetadata("es", "guides/", strings.guidesPage);

export default function Page() {
  return <GuidesPage lang="es"/>;
}
