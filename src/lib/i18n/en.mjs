import { FAQ, FEATURES, SUMMARY } from "../facts.mjs";

// The English wording of everything the languages share: the home page, menus, footers and
// labels. es.mjs, fr.mjs, de.mjs and ja.mjs have the same keys, plus the pages that English
// keeps elsewhere (questions in facts.mjs, guides in guides.mjs, support in legal.json).
export default {
  name: "English",
  dateLocale: "en-US",
  badge: { src: "/badges/download-on-the-app-store-black.svg", width: 168, alt: "Download on the App Store" },
  menu: {
    skip: "Skip to content", home: "Home", showsHome: "Shows home", main: "Main navigation", footer: "Footer navigation", language: "Language",
    features: "Features", questions: "Questions", guides: "Guides", support: "Support", privacy: "Privacy", terms: "Terms",
    getApp: "Get the app", getShows: "Get Shows", updated: "Updated {date}",
  },
  iconAlt: "Shows app icon",
  // Follows the bold word "Shows" in the box at the end of the questions and the guides.
  about: " is a concert tracker for iPhone. Free to download; Shows Pro is needed to use it.",
  // Under the App Store button on the guides and the printable concert log.
  trial: "Free for 14 days.",
  home: {
    title: "Shows: Concert Tracker & Gig Diary for iPhone",
    description: "Never forget a show: photos, videos, setlists, notes and stats in a private concert journal for iPhone.",
    eyebrow: "Shows for iPhone",
    tagline: ["Never forget", "a show."],
    intro: "Save the photos, videos, setlist and memories from each concert. See who you’ve seen most, and earn a pin for every milestone.",
    disclosure: "Free to download. Shows Pro is needed to use it.",
    phones: "Concert stats and a saved concert on two iPhones",
    statsAlt: "The Stats screen: 12 concerts in 9 cities, top artist and a map",
    detailAlt: "A saved Zach Bryan concert with two pins and photos",
    sample: "Shown with sample concerts.",
    benefitsEyebrow: "Your live music history",
    benefitsTitle: "Keep the concert, not just the ticket.",
    benefitsText: "Your camera roll has the photos. Shows keeps them with the concert they came from.",
    benefits: [
      ["Add a concert in one sentence", "Type who you saw, where and when, and Shows finds the concert. Or enter the details yourself."],
      ["Photos and videos from the concert", "Pick from what you shot that day, and write down what you want to remember."],
      ["Keep the setlist", "Bring in available setlists from setlist.fm or add songs yourself. Play the songs back with Apple Music or find them on Spotify."],
      ["See who you’ve seen most", "Your most-seen artists, venues, cities and years, and a map of where you’ve been. Earn a pin for every milestone."],
      ["Share the concert", "Turn a saved concert into a card with your photo, the date and the venue, and send it anywhere."],
      ["Look back", "See the concerts you went to on this day in past years. Turn on a reminder for anniversaries or for the morning after a concert."],
    ],
    galleryEyebrow: "Inside Shows",
    galleryTitle: "From the first concert to the fiftieth.",
    galleryLabel: "Screens from Shows",
    gallery: [
      "Your concerts, as photos: the Concerts list with Zach Bryan and The Lumineers",
      "Earn a pin for every milestone: the pin collection, 7 of 14 earned",
      "Add a concert in one sentence: Noah Kahan at Fenway Park with its setlist found",
      "Keep the photos and the setlist: a Zach Bryan concert with a 23-song setlist",
      "See who you’ve seen most: Stats with the top artist, 12 concerts and 9 cities",
      "Share a concert as a card: three share cards made from concert photos",
    ],
    keepingTitle: "Your journal stays yours.",
    keeping: [
      ["No account", "Use Shows without signing up for anything."],
      ["iCloud sync", "Your concerts sync through your own iCloud."],
      ["Backup export", "Export your journal whenever you want."],
    ],
    closeTitle: "Start with the last concert you saw.",
    close: ["Free to download. Shows Pro (monthly, annual or lifetime) is needed to use it.", "Current prices and any eligible trial are shown in the app."],
    questionsTitle: "Questions",
    allQuestions: "All questions",
  },
  data: { requires: "iOS 26.0 or later", offer: "Free to download. Shows Pro (monthly, annual or lifetime) is needed to use it." },
  summary: SUMMARY,
  features: FEATURES,
  faq: FAQ,
};
