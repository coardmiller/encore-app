import "../globals.css";
import { SiteLayout, siteMetadata } from "@/components/SiteLayout";

export { viewport } from "@/components/SiteLayout";
export const metadata = siteMetadata("de");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="de">{children}</SiteLayout>;
}
