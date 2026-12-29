import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { alternates } from "@/lib/i18n/index.mjs";

export const metadata: Metadata = { title: "Shows Support", alternates: alternates("en", "support/") };

export default function Page() {
  return <LegalPage kind="support"/>;
}
