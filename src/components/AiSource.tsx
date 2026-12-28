"use client";

import { useEffect } from "react";
import { aiSource, campaignName } from "@/lib/campaign.mjs";

// When the visitor came from an AI assistant, adds its name to the App Store links on the
// page, so App Store Connect can count those downloads. Nothing is stored or sent.
export function AiSource() {
  useEffect(() => {
    const source = aiSource(location.search, document.referrer);
    if (!source) return;
    for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="https://apps.apple.com/"][href*="ct="]')) {
      const url = new URL(link.href);
      url.searchParams.set("ct", campaignName(url.searchParams.get("ct") ?? "", source));
      link.href = url.href;
    }
  }, []);
  return null;
}
