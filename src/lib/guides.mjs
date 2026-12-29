// The one list of guides. The guide pages, the guides index, the sitemap, the structured
// data and /llms.txt (through PAGES in facts.mjs) all read from it.
// description: the guide's own page description. summary: the shorter line on the guides index and in /llms.txt.
// published: the day the guide first shipped. updated: the date shown on the page; change it when the guide changes.
// ct: the App Store campaign name for downloads that start on that guide (see site.mjs).
export const GUIDES = [
  {
    slug: "keep-track-of-concerts",
    title: "How to keep track of the concerts you've been to",
    description: "What you have to write down yourself because nobody else records it, what you can look up later, four places to keep it compared, and how to catch up on years of concerts you never logged.",
    summary: "What to write down yourself, what you can look up later, four places to keep it compared, and how to catch up on years of concerts.",
    published: "2026-12-11",
    updated: "2026-12-11",
    ct: "web-g-keep-track",
  },
  {
    slug: "find-an-old-concert",
    title: "How to find the date and setlist of a concert from years ago",
    description: "A worked example: finding the exact night of an Arcade Fire concert from 2010, telling two nights at the same venue apart, and what to do when the concert is not listed anywhere.",
    summary: "A worked example: finding the exact night, telling two nights at one venue apart, and what to do when the concert is not listed.",
    published: "2026-12-11",
    updated: "2026-12-11",
    ct: "web-g-old-concert",
  },
  {
    slug: "find-a-concert-setlist",
    title: "How to find the setlist from a concert you went to",
    description: "A worked example: finding the right setlist for one of two Pearl Jam nights at Wrigley Field, plus the opening act, festival sets, and setlists that are missing or incomplete.",
    summary: "A worked example: picking the right one of two nights, finding the opening act and festival sets, and what to do when a setlist is missing or incomplete.",
    published: "2026-12-23",
    updated: "2026-12-23",
    ct: "web-g-setlist",
  },
  {
    slug: "import-a-concert-list",
    title: "How to move a concert list from Notes or a spreadsheet into a concert app",
    description: "A worked example: turning eight untidy lines from Notes into a list an app can read, dealing with missing dates, exporting a spreadsheet correctly, and checking the result.",
    summary: "A worked example: cleaning up eight untidy lines, dealing with missing dates, exporting a spreadsheet, and checking the import.",
    published: "2026-12-23",
    updated: "2026-12-23",
    ct: "web-g-import",
  },
  {
    slug: "concert-wrapped",
    title: "How to make a concert wrapped for 2026",
    description: "A worked example: collecting nine concerts from 2026, counting the artists, venues, cities and miles correctly, and turning the numbers into images you can post.",
    summary: "A worked example: collecting a year of concerts, counting the numbers correctly, and making the images by hand or in Shows.",
    published: "2026-12-23",
    updated: "2026-12-23",
    ct: "web-g-wrapped",
  },
  {
    slug: "find-your-past-concerts",
    title: "How to find out which concerts you've been to",
    description: "Build a list from your ticket emails, Ticketmaster and AXS accounts, iPhone photos, calendar and bank statements, with the exact searches to type and one Billie Eilish concert followed through all of them.",
    summary: "A worked example: searching ticket emails, seller accounts, photos, calendar and bank statements for one concert, and turning what you find into a dated list.",
    published: "2026-12-28",
    updated: "2026-12-28",
    ct: "web-g-past-concerts",
  },
  {
    slug: "find-concert-photos-on-iphone",
    title: "How to find your concert photos and videos on iPhone",
    description: "A worked example with two Coldplay nights at the Rose Bowl: searching Photos by city, month and “concert”, using the map, fixing photos with no location, and making an album.",
    summary: "A worked example: searching Photos by city, month and concert, using the map, fixing missing dates and locations, and making an album for the night.",
    published: "2026-12-28",
    updated: "2026-12-28",
    ct: "web-g-photos",
  },
];

export const guidePath = (/** @type {{ slug: string }} */ guide) => `guides/${guide.slug}/`;

export function findGuide(/** @type {string} */ slug) {
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) throw new Error(`No guide called "${slug}" in src/lib/guides.mjs`);
  return guide;
}
