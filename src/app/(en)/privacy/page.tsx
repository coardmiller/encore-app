import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { longDate } from "@/lib/site.mjs";
import { EFFECTIVE } from "./effective";

export const metadata: Metadata = { title: "Shows Privacy Policy", alternates: { canonical: "privacy/" } };

export default function Page() {
  return <LegalPage kind="privacy" updated={longDate(EFFECTIVE)}/>;
}
