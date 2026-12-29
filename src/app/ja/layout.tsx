import "../globals.css";
import { SiteLayout, siteMetadata } from "@/components/SiteLayout";

export { viewport } from "@/components/SiteLayout";
export const metadata = siteMetadata("ja");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="ja">{children}</SiteLayout>;
}
