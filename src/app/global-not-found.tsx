import "./globals.css";
import type { Metadata } from "next";
import { SiteLayout } from "@/components/SiteLayout";

export const metadata: Metadata = { title: "404: This page could not be found." };

export default function NotFound() {
  return <SiteLayout lang="en">
    <main className="min-h-screen flex items-center justify-center gap-5 px-6">
      <h1 className="text-[24px] font-medium">404</h1>
      <p className="text-[14px]">This page could not be found.</p>
    </main>
  </SiteLayout>;
}
