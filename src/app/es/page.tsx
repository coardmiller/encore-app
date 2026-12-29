import { Home } from "@/components/Home";
import { pageMetadata } from "@/components/SiteLayout";
import strings from "@/lib/i18n/es.mjs";

export const metadata = pageMetadata("es", "", strings.home);

export default function Page() {
  return <Home lang="es"/>;
}
