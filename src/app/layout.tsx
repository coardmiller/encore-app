import "./globals.css";
import type { Metadata, Viewport } from "next";
import { APP_ID, PROVIDER_ID, SITE_URL } from "@/lib/site.mjs";
import { AiSource } from "@/components/AiSource";
import { AppJsonLd } from "@/components/JsonLd";

const title = "Shows: Concert Tracker & Gig Diary for iPhone";
const description = "Never forget a show: photos, videos, setlists, notes and stats in a private concert journal for iPhone.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title,
  description,
  alternates: { canonical: "./" },
  verification: { google: "n--ozv0YJM7izGPcf89vxz7VgJSUz6w_tWYIHoi-48Q" },
  keywords: ["concert tracker", "concert diary", "concert journal", "gig tracker", "gig diary", "setlist", "concert log", "live music journal", "concert history"],
  openGraph: { title, description, url: SITE_URL + "/", siteName: "Shows", images: [{ url: "app-icon.png", width: 1024, height: 1024, alt: "Shows app icon" }], type: "website" },
  twitter: { card: "summary", title, description, images: ["app-icon.png"] },
  // The Safari banner on iPhone, counted separately as "website-banner".
  other: { "apple-itunes-app": `app-id=${APP_ID}, affiliate-data=pt=${PROVIDER_ID}&ct=website-banner` },
};

export const viewport: Viewport = { themeColor: "#0a0807" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>{children}<AppJsonLd/><AiSource/></body></html>;
}
