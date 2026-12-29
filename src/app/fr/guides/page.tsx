import { pageMetadata } from "@/components/SiteLayout";
import { GuidesPage } from "@/components/TranslatedPages";
import strings from "@/lib/i18n/fr.mjs";

export const metadata = pageMetadata("fr", "guides/", strings.guidesPage);

export default function Page() {
  return <GuidesPage lang="fr"/>;
}
