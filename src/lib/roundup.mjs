// The page that compares concert tracker apps. The page itself, the guides index, the sitemap,
// the structured data and /llms.txt (through PAGES in facts.mjs) read from here.
// Everything said about another app was checked on the updated date. Check it all again before
// changing that date, and at least every three months.
export const ROUNDUP = {
  path: "best-concert-tracker-apps/",
  title: "Best concert tracker apps for iPhone (2026)",
  description: "Concert Archives, Encore, Gigs, Shows, Momento and setlist.fm compared on price, platforms, setlists, photos, import and export, plus Bandsintown and Songkick for upcoming concerts.",
  summary: "Six ways to keep a record of your concerts compared in one table, including ours, plus two apps for finding upcoming concerts.",
  published: "2026-12-28",
  updated: "2026-12-28",
};

// In the order they appear on the page. The order is by what each app is for.
export const ROUNDUP_APPS = [
  { name: "Concert Archives", url: "https://apps.apple.com/us/app/id1531993239" },
  { name: "Encore: Concert Tracker & Log", url: "https://apps.apple.com/us/app/id6748657647" },
  { name: "Gigs: Concert Tracker", url: "https://apps.apple.com/us/app/id6755610665" },
  { name: "Shows – Concert Tracker", url: "https://apps.apple.com/us/app/id6810457286" },
  { name: "Momento: Live Events", url: "https://apps.apple.com/us/app/id1598957582" },
  { name: "setlist.fm", url: "https://www.setlist.fm/" },
  { name: "Bandsintown", url: "https://apps.apple.com/us/app/id471394851" },
  { name: "Songkick", url: "https://apps.apple.com/us/app/id438690886" },
];

export const ROUNDUP_FAQ = [
  ["Is there a free concert tracker?", "setlist.fm says all of its features are free. Momento is free on iPhone, and its US App Store page lists no in-app purchases; its Android listing shows in-app purchases. Encore is free for the first 10 concerts. Shows is free to download, but you need Shows Pro to use it."],
  ["Which concert trackers work on Android?", "Concert Archives and Momento both have Android apps. setlist.fm is a website, so it needs no app. Shows has no Android version."],
  ["Can I import the concerts I marked on setlist.fm?", "Yes, into Concert Archives, Gigs or Shows. Gigs needs its paid Gold plan for unlimited imports, and Shows needs Pro."],
  ["Can I keep a concert history without making an account?", "Yes, in Shows, which has no account, and in Encore, where signing in is optional. setlist.fm needs you to sign in before you can mark a concert, and Concert Archives needs an account to upload photos. We found no statement about this for Gigs or Momento."],
  ["Can one app keep past concerts and find new ones?", "Gigs lists both: a record of the concerts you have been to, and upcoming concerts with a heads-up about new ones. In Shows you can look up an upcoming concert and add it, but there are no tour alerts."],
];
