import { Home } from "@/components/Home";
import { pageMetadata } from "@/components/SiteLayout";
import strings from "@/lib/i18n/fr.mjs";

export const metadata = pageMetadata("fr", "", strings.home);

export default function Page() {
  return <Home lang="fr"/>;
}
