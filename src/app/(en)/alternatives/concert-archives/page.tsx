import { alternativeMetadata, AlternativePage } from "@/components/AlternativePage";
import { asset, PAGE_CT } from "@/lib/site.mjs";

export const metadata = alternativeMetadata("concert-archives");

export default function Page() {
  return <AlternativePage slug="concert-archives" ct={PAGE_CT.altArchives}
    lead="This page is for people who use Concert Archives, or are thinking about it, and want to see another iPhone app. Shows is a private concert journal for iPhone. It keeps the setlist, your photos and your notes for each concert, with no ads and no account."
    facts={{
      price: "Free to download. Pro $3.99 a month or $39.99 a year. Pro+ $8.99 a month or $89.99 a year",
      account: "Yes, to add concerts or upload photos. It is free",
      ads: "Yes",
      platforms: "iPhone, iPad, Android and the web",
      setlists: "Yes, when setlist.fm has one",
      photos: "Yes",
      importing: "setlist.fm, Songkick, spreadsheets",
      exporting: "Yes, a spreadsheet",
      friends: "Share a profile, follow friends and see their histories",
      upcoming: "Add ones you plan to see. Links to buy tickets",
    }}>
    <h2>Where Concert Archives is the better choice</h2>
    <ul>
      <li><strong>You use Android, an iPad or a computer.</strong> Concert Archives works on all of them. Shows is only on iPhone.</li>
      <li><strong>You have an older iPhone.</strong> Concert Archives runs on iOS 15.1. Shows needs iOS 26.</li>
      <li><strong>You don’t want to pay.</strong> You can make a free account and add your concerts. Shows needs Pro after the trial.</li>
      <li><strong>You want to follow friends.</strong> You can see the concerts they have been to and the ones they plan to see. Shows has nothing like this.</li>
      <li><strong>You want a shared database.</strong> Its maker says it has more than 12 million concerts, and you can add one that is missing.</li>
    </ul>

    <h2>Where Shows is different</h2>
    <ul>
      <li><strong>There is no account.</strong> Your concerts are saved on your iPhone and sync through your own iCloud.</li>
      <li><strong>There are no ads and no public profile.</strong> Other people see a concert only if you share it.</li>
      <li><strong>You can pay once.</strong> The App Store lists monthly and annual plans for Concert Archives. Shows has those and a lifetime purchase.</li>
      <li><strong>You add a concert by band and year.</strong> Pick the band and type the year, and Shows finds the concert. It saves the setlist when setlist.fm has one.</li>
    </ul>

    <h2>Moving your concerts over</h2>
    <ol>
      <li>In the Concert Archives app, open Menu, then Settings, and tap “Export to Spreadsheet”. On its website, the same option is in the menu under your avatar. The spreadsheet comes by email.</li>
      <li>Open it and check that it has a column for the artist and a column for the date. If it is not a CSV file, save it as one.</li>
      <li>In Shows, go to Settings, then Import concerts, and choose the file.</li>
    </ol>
    <p>Shows’ import was built and tested with Concert Archives files. Read the list Shows gives you before you add it. Photos do not come across. <a href={asset("/guides/import-a-concert-list/")}>How to import a concert list</a> covers date formats and saving a CSV.</p>
    <p>If you marked your concerts on setlist.fm as well, type your setlist.fm username in Shows to import them from there.</p>
  </AlternativePage>;
}
