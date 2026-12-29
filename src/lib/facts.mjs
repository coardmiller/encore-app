// One source for the facts about Shows that the FAQ page, the structured data and
// /llms.txt all read from, so the three never disagree. Keep every answer true to
// the app and to src/lib/legal.json; no prices here (they are shown in the app).
export const SUMMARY = "Shows is a concert tracker for iPhone. You save each concert you go to with its date, venue, setlist, photos, videos and notes, and the app shows who you have seen most, where you have been and how far you travelled.";

export const FAQ = [
  ["What is Shows?", "Shows is a concert tracker and concert journal for iPhone. You add each concert you have been to, and it keeps the date, the venue, the setlist, your photos and videos, your notes and who you went with in one place. From those concerts it builds stats, a map and a year in review."],
  ["How much does Shows cost?", "Shows is free to download. Shows Pro is needed to keep adding concerts, and it comes as a monthly subscription, an annual subscription or a one-time lifetime purchase. Current prices and any free trial you are eligible for are shown in the app before you buy."],
  ["Do I need an account?", "No. Shows works without signing up for anything. Your concerts are saved on your iPhone and sync through your own iCloud when iCloud sync is on."],
  ["Can I add concerts from years ago?", "Yes. Type who you saw, where and when, for example the artist, the year and the city, and Shows looks for the concert and its setlist. If it is not found you can enter the details yourself. You can also start from a photo or a ticket screenshot from that night."],
  ["Where do the setlists come from?", "Setlists come from setlist.fm when one is available for that concert, and you can add or change songs yourself. Coverage varies, so some concerts have no setlist to bring in."],
  ["Can I play the setlist?", "Yes. You can play the songs with Apple Music, which needs its own subscription, or look them up on Spotify."],
  ["What stats does it show?", "Your most-seen artists, venues, cities and years, a map of where you have been, the miles you travelled if you enter a home ZIP or postal code, and a year in review. You earn a pin for milestones along the way."],
  ["Can I save upcoming concerts?", "Yes. You can add a concert that has not happened yet and fill in the photos and notes afterwards."],
  ["Is my concert journal private?", "Yes. There is no public profile or feed. Nothing leaves your journal unless you share a concert card or export a backup yourself."],
  ["What happens to my concerts if I cancel Shows Pro?", "They stay. Saved concerts remain available to read, edit and export after a subscription ends."],
  ["Can I export my concerts?", "Yes. You can export a backup of your journal from the app whenever you want."],
  ["Is there an Android, iPad or web version?", "Not today. Shows is made for iPhone and needs iOS 26 or later."],
  ["Who makes Shows?", "Shows is made by Coard Miller, an independent developer. For help, email coard@freespaceapps.com."],
];

export const FEATURES = [
  "Add a concert by typing who you saw, where and when; Shows finds the concert",
  "Start a concert from a photo or a ticket screenshot",
  "Photos, videos and notes kept with the concert they came from",
  "Setlists from setlist.fm where available, or added by hand",
  "Play the setlist with Apple Music or find the songs on Spotify",
  "Stats: most-seen artists, venues, cities and years, a map and travel miles",
  "A year in review of your concerts",
  "Pins earned for milestones",
  "Share a concert as a card with your photo, the date and the venue",
  "On-this-day look-backs and optional reminders",
  "No account; iCloud sync; journal backup export",
];

export const PAGES = [
  ["faq/", "Questions and answers", "What Shows does, what it costs, whether you need an account and where your concerts are kept."],
  ["guides/keep-track-of-concerts/", "How to keep track of the concerts you've been to", "What to write down yourself, what you can look up later, four places to keep it compared, and how to catch up on years of concerts."],
  ["guides/find-an-old-concert/", "How to find the date and setlist of a concert from years ago", "A worked example: finding the exact night, telling two nights at one venue apart, and what to do when the concert is not listed."],
  ["guides/find-a-concert-setlist/", "How to find the setlist from a concert you went to", "A worked example: picking the right one of two nights, finding the opening act and festival sets, and what to do when a setlist is missing or incomplete."],
  ["guides/import-a-concert-list/", "How to move a concert list from Notes or a spreadsheet into a concert app", "A worked example: cleaning up eight untidy lines, dealing with missing dates, exporting a spreadsheet, and checking the import."],
  ["guides/concert-wrapped/", "How to make a concert wrapped for 2026", "A worked example: collecting a year of concerts, counting the numbers correctly, and making the images by hand or in Shows."],
  ["guides/find-your-past-concerts/", "How to find out which concerts you've been to", "A worked example: searching ticket emails, seller accounts, photos, calendar and bank statements for one concert, and turning what you find into a dated list."],
  ["guides/find-concert-photos-on-iphone/", "How to find your concert photos and videos on iPhone", "A worked example: searching Photos by city, month and concert, using the map, fixing missing dates and locations, and making an album for the night."],
];
