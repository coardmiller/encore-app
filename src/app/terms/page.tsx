import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { longDate } from "@/lib/site.mjs";
import { EFFECTIVE } from "./effective";

export const metadata: Metadata = { title: "Shows Terms of Use", alternates: { canonical: "terms/" } };

export default function Page() {
  return <LegalPage kind="terms" updated={longDate(EFFECTIVE)}/>;
}
