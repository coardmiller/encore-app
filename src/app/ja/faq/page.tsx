import { pageMetadata } from "@/components/SiteLayout";
import { FaqPage } from "@/components/TranslatedPages";
import strings from "@/lib/i18n/ja.mjs";

export const metadata = pageMetadata("ja", "faq/", strings.faqPage);

export default function Page() {
  return <FaqPage lang="ja"/>;
}
