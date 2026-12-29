import { Home } from "@/components/Home";
import { pageMetadata } from "@/components/SiteLayout";
import strings from "@/lib/i18n/ja.mjs";

export const metadata = pageMetadata("ja", "", strings.home);

export default function Page() {
  return <Home lang="ja"/>;
}
