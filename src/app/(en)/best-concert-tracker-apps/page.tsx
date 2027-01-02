import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { FaqJsonLd, RoundupJsonLd } from "@/components/JsonLd";
import { ALTERNATIVES } from "@/lib/alternatives.mjs";
import { ROUNDUP, ROUNDUP_APPS, ROUNDUP_FAQ } from "@/lib/roundup.mjs";
import { alternates } from "@/lib/i18n/index.mjs";
import { appStoreUrl, asset, longDate, PAGE_CT, SUPPORT_EMAIL } from "@/lib/site.mjs";

const { title, description, path } = ROUNDUP;
export const metadata: Metadata = { title, description, alternates: alternates("en", path), openGraph: { title, description, url: path, type: "article" } };

const checked = longDate(ROUNDUP.updated);
const NC = "Not checked";

// Both tables have the same rows. A blank fact is "Not checked", never "No".
const ROWS = ["Record of past concerts", "Upcoming concerts", "iPhone app", "iPad app", "Android app", "Web version", `Price (US App Store, ${checked})`, "Account needed", "Setlists", "Photos and videos", "Import your history", "Export", "Map of your concerts", "Friends", "Ads"];
const TRACKERS: [name: string, cells: string[]][] = [
  ["Concert Archives", ["Yes", "Logs planned concerts. Finding new ones not checked", "Yes", "Yes", "Yes", "Yes", "Free download. Pro $3.99 a month or $39.99 a year. Pro+ $8.99 a month or $89.99 a year", "Yes, to upload photos", "Yes", "Yes", "setlist.fm, Songkick, spreadsheets", "Yes, a spreadsheet", NC, "Follow friends and see their histories", "Yes"]],
  ["Encore", ["Yes", "Its maker says it does not discover tours", "Yes", "No", "No", "No", "First 10 concerts free. Premium $1.99 a week or $9.99 a year. Lifetime purchase also listed", "No, sign-in is optional", "Its store page says you can save setlists. Its website says you type them into a concert’s notes", "Yes", NC, NC, NC, "Friends feed, shared festival groups, compare stats", "No"]],
  ["Gigs", ["Yes", "Yes, with a heads-up for new shows", "Yes", "Yes", NC, NC, "Free to start. Gold from $2.99 a month. Annual and lifetime purchases also listed", NC, "Yes", "Yes. Unlimited with Gold", "setlist.fm, Concert Archives, CSV. Unlimited with Gold", "CSV, with Gold", "Yes, of venues", "Share gigs and stats", "Gold is ad-free"]],
  ["Shows", ["Yes", "Look one up and add it. No tour alerts", "Yes", "No", "No", "No", "Free download. Pro $3.99 a month, $19.99 a year or $59.99 once. Pro is needed to use the app", "No", "Yes, when setlist.fm has one, or add your own", "Yes", "A list from Notes, spreadsheets, setlist.fm", "Yes, a journal backup", "Yes", "Note who you went with. No public profile or feed", "No"]],
  ["Momento", ["Yes, and sports", NC, "Yes", NC, "Yes", NC, "Free on iPhone, with no in-app purchases listed. Its Android listing shows in-app purchases", NC, NC, "Yes", NC, NC, NC, "Tag friends, see other fans’ photos", NC]],
  ["setlist.fm", ["Yes", NC, "None of its own found in a US App Store search", NC, NC, "Yes", "Free website", "Yes, to mark concerts you attended", "Yes", NC, NC, NC, NC, NC, NC]],
];
const FINDERS: [name: string, cells: string[]][] = [
  ["Bandsintown", [NC, "Yes, with alerts for shows nearby", "Yes", "Yes", "Yes", "Yes", "Free. No in-app purchases listed", "Yes, to follow artists", NC, NC, NC, NC, NC, "Posts and comments", "Yes"]],
  ["Songkick", [NC, "Yes, with alerts for tour dates nearby", "Yes", NC, "Yes", "Yes", "Free. No in-app purchases listed", NC, NC, NC, NC, NC, NC, "Share concerts and make plans", NC]],
];

function Compare({ label, apps, className }: { label: string; apps: typeof TRACKERS; className?: string }) {
  return <div className="table-wrap" role="region" aria-label={label} tabIndex={0}><table className={`compare ${className ?? ""}`}>
    <thead><tr><td/>{apps.map(([name]) => <th key={name} scope="col">{name}</th>)}</tr></thead>
    <tbody>{ROWS.map((row, i) => <tr key={row}><th scope="row">{row}</th>{apps.map(([name, cells]) => <td key={name}>{cells[i]}</td>)}</tr>)}</tbody>
  </table></div>;
}

// Each app's name links once, here. Ours carries this page's App Store campaign name.
function App({ name }: { name: string }) {
  const app = ROUNDUP_APPS.find((a) => a.name === name);
  if (!app) throw new Error(`No app called "${name}" in src/lib/roundup.mjs`);
  return <h3><a href={name.startsWith("Shows") ? appStoreUrl(PAGE_CT.roundup) : app.url} rel="noopener">{name}</a></h3>;
}

export default function Page() {
  return <ReadingPage title={title} path={path} ct={PAGE_CT.roundup} lead="For a concert history on Android and the web as well as iPhone, look at Concert Archives; for a diary on iPhone, look at Encore if you go to festivals with a group, Gigs if you also want to find upcoming concerts, or Shows if you want a private journal with no account. Momento covers sports as well as concerts, setlist.fm is a free website for setlists and marking the concerts you attended, and Bandsintown and Songkick are for finding upcoming concerts.">
    <RoundupJsonLd/>
    <FaqJsonLd items={ROUNDUP_FAQ}/>

    <p>We make Shows, one of the apps on this page. We did not install or test any app for it. The facts come from store listings and the makers’ own pages, and <a href="#how-we-compared">how we compared</a> has the details.</p>
    <p className="text-[13px]">Last updated {checked}</p>

    <h2>Compared side by side</h2>
    <p>The apps are grouped by what they are for and are not ranked. “Not checked” means we found no statement about it in the pages we read. The app may still do it.</p>
    <Compare label="Concert trackers compared" apps={TRACKERS}/>

    <h2>For Android, the web and following friends</h2>
    <App name="Concert Archives"/>
    <p>Concert Archives has a website and apps for iPhone, iPad and Android. You log concerts and festivals you have been to or plan to go to, with setlists, photos, videos and notes. Its maker says the database has more than 12 million concerts, and you can add one that is missing. It shows your history by year and sends anniversary reminders.</p>
    <p><strong>What it does that Shows does not:</strong> it works on iPad, Android and the web, and you can follow friends to see their histories and upcoming concerts.</p>
    <p>There are two paid plans, Pro and Pro+. We could not confirm what each one adds.</p>

    <h2>For a concert diary on iPhone</h2>
    <p>These three are in alphabetical order.</p>
    <App name="Encore: Concert Tracker & Log"/>
    <p>Encore keeps photos, videos, ratings and notes for each concert, with your top artists and venues and a year in review. It has a festival archive with the lineup by day and a map. It suits people who go to festivals with a group. The first 10 concerts are free, there are no ads, and signing in is optional.</p>
    <p><strong>What it does that Shows does not:</strong> it has a friends feed and shared festival groups, and it runs on iOS 18. Shows needs iOS 26 or later.</p>
    <App name="Gigs: Concert Tracker"/>
    <p>Gigs keeps your past concerts and helps you find upcoming ones, on iPhone and iPad. It suits people who want both in one app. You can save photos, videos, notes, setlists and tickets, and rate each performance. It imports from setlist.fm, Concert Archives and CSV files, and it has widgets that count down to a concert. The paid Gold plan adds iCloud backup, calendar sync, CSV export, and unlimited photos, videos and imports, and it removes the ads.</p>
    <p><strong>What it does that Shows does not:</strong> it has an iPad app, and it gives you a heads-up about new shows.</p>
    <App name="Shows – Concert Tracker"/>
    <p>Shows is our app. It is a private concert journal that needs no account and has no ads. Each concert keeps its photos, videos, notes, setlist and the people you went with, and the app shows your most-seen artists, favorite venues and cities, and a map of your concerts. It suits people who want to keep their concert history to themselves. If you already have a history, you can paste a list from Notes, open a spreadsheet, or import the concerts you marked on setlist.fm.</p>
    <p><strong>Its limits:</strong> there is no iPad, Android or web version, and it needs iOS 26 or later. It has no public profile, no feed and no tour alerts. Some concerts have no setlist to bring in. The download is free, but you need Shows Pro to use the app. If you stop paying, you can still read, edit and export the ones you saved.</p>

    <h2>For sports as well as concerts</h2>
    <App name="Momento: Live Events"/>
    <p>Momento records games as well as concerts, on iPhone and Android. Its maker says the event database covers more than 800 sports leagues and over 3.5 million concert performances, and you can add events that are missing. You can add photos, tag friends and share a digital ticket stub. Its US App Store page lists no in-app purchases. Its Google Play page says the Android app has them.</p>
    <p><strong>What it does that Shows does not:</strong> it covers sports, it has an Android app, and it shows photos and videos from other fans.</p>

    <h2>For free setlists on a website</h2>
    <App name="setlist.fm"/>
    <p>setlist.fm is a setlist wiki. Find a concert, click “I Was There”, and it goes on your list of attended concerts. It gives you concert and song statistics, and you can set your attendance so only you can see it. You need to sign in to mark concerts. Its FAQ says all of its features are free. Shows gets its setlists from here.</p>
    <p><strong>What it does that Shows does not:</strong> it works in a web browser, and it costs nothing however many concerts you mark.</p>

    <h2>For finding upcoming concerts</h2>
    <p>Bandsintown and Songkick tell you when artists you like are playing near you. We could not confirm whether either one keeps a record of concerts you have been to.</p>
    <App name="Bandsintown"/>
    <p>Follow artists, or sync Spotify or Apple Music, and Bandsintown alerts you to shows nearby. It links to tickets from official sellers and has reviews you can read before you go. It is free, on iPhone, iPad, Android and the web.</p>
    <p><strong>What it does that Shows does not:</strong> it alerts you to nearby shows by artists you follow, and it works on iPad, Android and the web.</p>
    <App name="Songkick"/>
    <p>Track artists yourself or bring them in from Apple Music, Spotify or your music library, and Songkick notifies you about tour dates and festivals nearby. You can add concerts to your plans, get ticket reminders and share concerts with friends. It is free, on iPhone, Android and the web.</p>
    <p><strong>What it does that Shows does not:</strong> it notifies you about tour dates nearby, and it works on Android and the web.</p>
    <Compare label="Apps for finding upcoming concerts compared" apps={FINDERS} className="two"/>

    <h2>Alternatives</h2>
    <p>Each of these compares Shows with one other app.</p>
    <ul>{ALTERNATIVES.map((a) => <li key={a.slug}><a href={asset(`/${a.path}`)}>{a.title}</a></li>)}</ul>

    <h2 id="how-we-compared">How we compared</h2>
    <p>On {checked}, we read each app’s US App Store page, Google Play pages, and the makers’ own websites and help pages. For Shows we used our App Store page and <a href={asset("/faq/")}>our questions page</a>. We did not install or test any app for this page, so what it says about features is what each maker says.</p>
    <p>Some pages on the Concert Archives, Bandsintown and Songkick websites would not open for us, which is one reason those apps have facts marked “Not checked”. We did not check whether any of the apps work offline.</p>
    <p>Prices are in US dollars from the US App Store on {checked}. They vary by country and can change.</p>
    <p>If something here is wrong, email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p>

    <h2>Questions</h2>
    {ROUNDUP_FAQ.map(([q, a]: string[]) => <section key={q}><h3>{q}</h3><p>{a}</p></section>)}
  </ReadingPage>;
}
