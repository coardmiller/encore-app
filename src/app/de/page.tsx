import { Home } from "@/components/Home";
import { pageMetadata } from "@/components/SiteLayout";
import strings from "@/lib/i18n/de.mjs";

export const metadata = pageMetadata("de", "", strings.home);

export default function Page() {
  return <Home lang="de"/>;
}
