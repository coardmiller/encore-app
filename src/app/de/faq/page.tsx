import { pageMetadata } from "@/components/SiteLayout";
import { FaqPage } from "@/components/TranslatedPages";
import strings from "@/lib/i18n/de.mjs";

export const metadata = pageMetadata("de", "faq/", strings.faqPage);

export default function Page() {
  return <FaqPage lang="de"/>;
}
