import { pageMetadata } from "@/components/SiteLayout";
import { FaqPage } from "@/components/TranslatedPages";
import strings from "@/lib/i18n/es.mjs";

export const metadata = pageMetadata("es", "faq/", strings.faqPage);

export default function Page() {
  return <FaqPage lang="es"/>;
}
