import "../globals.css";
import type { Metadata } from "next";
import { SiteLayout, siteMetadata } from "@/components/SiteLayout";

export { viewport } from "@/components/SiteLayout";
export const metadata: Metadata = {
  ...siteMetadata("en"),
  keywords: ["concert tracker", "concert diary", "concert journal", "gig tracker", "gig diary", "setlist", "concert log", "live music journal", "concert history"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="en">{children}</SiteLayout>;
}
