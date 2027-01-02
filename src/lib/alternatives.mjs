// The "alternative to" pages, one for each other concert tracker that people search an alternative for (two so far). The pages, the
// roundup's list of them, the sitemap, the structured data and /llms.txt (through PAGES in
// facts.mjs) read from here. Their App Store campaign names are in site.mjs.
//
// claims is the record behind each page: everything it says about the other app, and where that
// was read on the updated date. The owner has used these apps, and each claim is what the app's own pages say. What a page says from the owner's own use (Momento: it needs an account and has no setlists) is marked on the page and has no entry here. Check every claim again before
// changing that date, and at least every three months. A claim that cannot be checked comes out.
const ARCHIVES = { store: "https://apps.apple.com/us/app/id1531993239", play: "https://play.google.com/store/apps/details?id=org.concertarchives", help: "https://support.concertarchives.org/knowledgebase/articles/" };
const MOMENTO = { store: "https://apps.apple.com/us/app/id1598957582", play: "https://play.google.com/store/apps/details?id=com.momentomarket.app", site: "https://www.acmomento.com/" };

export const ALTERNATIVES = [
  {
    slug: "concert-archives", app: "Concert Archives", url: ARCHIVES.store,
    title: "Concert Archives alternative for iPhone: Shows",
    description: "Shows and Concert Archives compared on price, accounts, ads, platforms, setlists, import and export, with how to move your concerts over.",
    summary: "Shows and Concert Archives side by side, where each one is the better choice, and how to move your concerts over.",
    published: "2027-01-02", updated: "2027-01-02",
    claims: [
      ["Free download. Pro $3.99 a month or $39.99 a year, Pro+ $8.99 a month or $89.99 a year. No one-time purchase listed", ARCHIVES.store],
      ["Runs on iPhone and iPad, from iOS and iPadOS 15.1", ARCHIVES.store],
      ["Has an Android app", ARCHIVES.play],
      ["Has a website where you can use your account", `${ARCHIVES.help}2005273`],
      ["Contains ads", ARCHIVES.store],
      ["Contains ads (Android)", ARCHIVES.play],
      ["An account is free, and you add concerts with one", `${ARCHIVES.help}1928869`],
      ["Uploading photos needs an account", `${ARCHIVES.help}2016569`],
      ["Looks for setlists on setlist.fm", `${ARCHIVES.help}300055`],
      ["Photos and videos on concert pages", ARCHIVES.store],
      ["Imports from setlist.fm, Songkick and spreadsheets", ARCHIVES.store],
      ["Exports to a spreadsheet from Menu, Settings, Export to Spreadsheet, or from the website, and emails it to you", `${ARCHIVES.help}2005273`],
      ["You can share a profile and follow friends to see their concert histories and upcoming shows", ARCHIVES.store],
      ["You can add upcoming concerts you plan to see, and it has links to buy tickets", ARCHIVES.store],
      ["Its maker says the database has more than 12 million concerts, and you can add a missing one", ARCHIVES.store],
    ],
  },
  {
    slug: "momento", app: "Momento", url: MOMENTO.store,
    title: "Momento alternative for iPhone: Shows",
    description: "Shows and Momento: Live Events compared on price, accounts, ads, platforms, sports, setlists, photos, import and export.",
    summary: "Shows and Momento: Live Events side by side, and where each one is the better choice.",
    published: "2027-01-02", updated: "2027-01-02",
    claims: [
      ["Free on iPhone, with no in-app purchases listed", MOMENTO.store],
      ["The Android app is listed with in-app purchases", MOMENTO.play],
      ["Runs on iPhone from iOS 16.4. iPad is not in its compatibility list", MOMENTO.store],
      ["Has an Android app", MOMENTO.play],
      ["The App Store page does not list advertising under what the app contains", MOMENTO.store],
      ["The Google Play page has no “Contains ads” label", MOMENTO.play],
      ["Records games as well as concerts. Its maker says the database covers more than 800 sports leagues and over 3.5 million concert performances", MOMENTO.store],
      ["You can add an event that is missing", MOMENTO.site],
      ["Add your own photos, tag friends and share a digital ticket stub", MOMENTO.store],
      ["Has a fan profile, and shows photos and videos from other fans at the same event", MOMENTO.store],
      ["You can add games you are going to", MOMENTO.store],
    ],
  },
].map((page) => ({ ...page, path: `alternatives/${page.slug}/` }));

export function findAlternative(/** @type {string} */ slug) {
  const page = ALTERNATIVES.find((a) => a.slug === slug);
  if (!page) throw new Error(`No page called "${slug}" in src/lib/alternatives.mjs`);
  return page;
}
