import "../globals.css";
import { SiteLayout, siteMetadata } from "@/components/SiteLayout";

export { viewport } from "@/components/SiteLayout";
export const metadata = siteMetadata("fr");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="fr">{children}</SiteLayout>;
}
