import { pageMetadata } from "@/components/SiteLayout";
import { FaqPage } from "@/components/TranslatedPages";
import strings from "@/lib/i18n/fr.mjs";

export const metadata = pageMetadata("fr", "faq/", strings.faqPage);

export default function Page() {
  return <FaqPage lang="fr"/>;
}
